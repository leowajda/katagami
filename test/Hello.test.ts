import { expect } from "bun:test"

import { Arbitrary, Effect, Schema } from "effect"
import { TestConsole } from "effect/testing"

import { Hello } from "../src/Hello.ts"
import { tester } from "./lib/effect.ts"

const it = tester(Hello.layer)

it.effect("writes the greeting to the console", () =>
  Effect.gen(function* () {
    const hello = yield* Hello
    yield* hello.say("world")
    const lines = yield* TestConsole.logLines
    expect(lines).toEqual(["Hello, world!"])
  })
)

it.effect("greets each name", () =>
  Effect.gen(function* () {
    const hello = yield* Hello
    const result = yield* Arbitrary.checkEffect(Arbitrary.schema(Schema.String), (name) =>
      Effect.gen(function* () {
        yield* hello.say(name)
        const lines = yield* TestConsole.logLines
        return lines.at(-1) === `Hello, ${name}!`
      })
    )
    expect(Arbitrary.formatCheckFailure(result)).toBeUndefined()
  })
)
