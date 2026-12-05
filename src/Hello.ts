import { Console, Context, Effect, Layer } from "effect"

export class Hello extends Context.Service<
  Hello,
  {
    readonly say: (name: string) => Effect.Effect<void>
  }
>()("Hello") {
  static readonly layer = Layer.succeed(
    Hello,
    Hello.of({
      say: Effect.fn("Hello.say")(function* (name: string): Effect.fn.Return<void> {
        yield* Console.log(`Hello, ${name}!`)
      })
    })
  )
}
