import * as BunRuntime from "@effect/platform-bun/BunRuntime"
import { Effect } from "effect"

import { Hello } from "./Hello.ts"

const program = Effect.gen(function* () {
  const hello = yield* Hello
  yield* hello.say("world")
})

BunRuntime.runMain(program.pipe(Effect.provide(Hello.layer)))
