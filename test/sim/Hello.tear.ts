import { host } from "@anomaly/tear/host"
import { EffectHostScheduler } from "@anomaly/tear/host/effect"
import { expect, g, generated, test } from "@anomaly/tear/mbt"
import { Array as Arr, Effect, Exit, Layer, Order, Scope } from "effect"
import { TestConsole } from "effect/testing"

import { Hello } from "../../src/Hello.ts"

type Names = ReadonlyArray<string>

const hello = host({
  open: () => {
    const scheduler = new EffectHostScheduler()
    const services = Layer.provideMerge(Hello.layer, TestConsole.layer)
    return scheduler.run(
      Effect.gen(function* () {
        const scope = yield* Scope.make()
        const context = yield* Layer.buildWithScope(services, scope)
        return { context, scheduler, scope }
      })
    )
  },
  act: (app, names: Names) =>
    app.scheduler.run(
      Hello.use((service) => Effect.forEach(names, service.say, { concurrency: "unbounded", discard: true })).pipe(
        Effect.provideContext(app.context)
      )
    ),
  observe: (app) =>
    app.scheduler.run(TestConsole.logLines.pipe(Effect.map(Arr.map(String)), Effect.provideContext(app.context))),
  scheduler: (app) => app.scheduler,
  close: (app) => app.scheduler.run(Scope.close(app.scope, Exit.void))
})

export default test({
  id: "hello",
  maxSteps: 8,
  hosts: { hello },
  state: () => ({ greeted: Arr.empty<string>() }),
  choices: () => [generated<Names>("names", g.array(g.alphanumeric(), { minLen: 1, maxLen: 3 }))],
  act: (world, names) => {
    world.hosts.hello.send(names)
    world.state.greeted = Arr.appendAll(world.state.greeted, names)
  },
  check: (world) => {
    const expected = Arr.map(world.state.greeted, (name) => `Hello, ${name}!`)
    expect(Arr.sort(world.snapshots.hello, Order.String), "each name gets one greeting").toEqual(
      Arr.sort(expected, Order.String)
    )
  }
})
