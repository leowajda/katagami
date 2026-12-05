import { onTestFinished, test } from "bun:test"

import type { Scope } from "effect"
import { Effect, Fiber, Layer } from "effect"
import { TestClock, TestConsole } from "effect/testing"

interface Tester<R> {
  /** Runs the effect with a test clock and a test console. */
  readonly effect: <A, E>(name: string, body: () => Effect.Effect<A, E, R | Scope.Scope>) => void
  /** Runs the effect with the real clock and the real console. */
  readonly live: <A, E>(name: string, body: () => Effect.Effect<A, E, R | Scope.Scope>) => void
}

const TestServices = Layer.mergeAll(TestClock.layer(), TestConsole.layer)

const run = <A, E, R>(
  name: string,
  body: () => Effect.Effect<A, E, R | Scope.Scope>,
  services: Layer.Layer<R>
): void => {
  test(name, () => {
    const stop = new AbortController()
    const fiber = Effect.runFork(Effect.suspend(body).pipe(Effect.scoped, Effect.provide(services)), {
      signal: stop.signal
    })
    // Bun stops a test at its time limit. The effect then stops too, and the
    // hook waits until the effect has released what it holds.
    onTestFinished(() => {
      stop.abort()
      return fiber.pipe(Fiber.await, Effect.runPromise)
    })
    // The result of a test that Bun stopped has no reader, so it is not a second error.
    return fiber.pipe(
      Fiber.await,
      Effect.flatMap((exit) => (stop.signal.aborted ? Effect.void : Effect.asVoid(exit))),
      Effect.runPromise
    )
  })
}

/**
 * Makes the tester for effects that need the services of a layer: const it = tester(Hello.layer).
 * Each test builds the layer again, so no test sees the state of a different test.
 */
export const tester = <R, E>(services: Layer.Layer<R, E>): Tester<R> => {
  const live = services.pipe(Layer.orDie)
  return {
    effect: (name, body) => {
      run(name, body, Layer.provideMerge(live, TestServices))
    },
    live: (name, body) => {
      run(name, body, live)
    }
  }
}

/** The tester for an effect that needs no service: it.effect("name", () => effect). */
export const it = tester(Layer.empty)
