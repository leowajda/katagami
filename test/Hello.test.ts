import { expect } from "bun:test"

import { Effect } from "effect"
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
