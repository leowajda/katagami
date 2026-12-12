[![ci](https://github.com/leowajda/katagami/actions/workflows/ci.yml/badge.svg)](https://github.com/leowajda/katagami/actions/workflows/ci.yml)
[![template](https://github.com/leowajda/katagami/actions/workflows/template.yml/badge.svg)](https://github.com/leowajda/katagami/actions/workflows/template.yml)
[![effect](https://img.shields.io/github/package-json/dependency-version/leowajda/katagami/effect)](https://effect.website)
[![runtime](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fleowajda%2Fkatagami%2Fmaster%2Fpackage.json&query=%24.packageManager&label=runtime)](https://bun.com)
[![license](https://img.shields.io/github/license/leowajda/katagami)](../LICENSE.md)

# Katagami

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../art/genesis-white.svg">
  <img alt="型紙 Katagami" src="../art/genesis-dark.svg">
</picture>
<br>
<br>

[Bun] template for [Effect] programs that agents write. Types, rules, architecture, dead code and tests at their strictest; [Effect] first.

```sh
bun create leowajda/katagami my-program
```

| Check                      | Tool                                                     | Configuration                                                   |
| -------------------------- | -------------------------------------------------------- | --------------------------------------------------------------- |
| Format                     | [`bun fmt`]                                              | `[fmt]` in [`bunfig.toml`](../bunfig.toml)                      |
| Types                      | `bun check`, the type check of [Bun] with [TypeScript 7] | [`tsconfig.json`](../tsconfig.json)                             |
| Rules                      | [Oxlint]                                                 | [`.oxlintrc.json`](../.oxlintrc.json)                           |
| Dead code and architecture | [rev-dep]                                                | [`.rev-dep.config.jsonc`](../.rev-dep.config.jsonc)             |
| Tests                      | [`bun test`]                                             | `[test]` in [`bunfig.toml`](../bunfig.toml), [`test/`](../test) |

## Tests

[`bun test`] cannot run an [Effect] effect, so [`test/lib/effect.ts`](../test/lib/effect.ts) adds `it.effect` (a [`TestClock`] and a [`TestConsole`]), `it.live` (the real clock and console) and `tester(layer)` (a new copy of the [`Layer`] for each test).

```ts
const it = tester(Hello.layer)

it.effect("writes the greeting to the console", () =>
  Effect.gen(function* () {
    const hello = yield* Hello
    yield* hello.say("world")
    const lines = yield* TestConsole.logLines
    expect(lines).toEqual(["Hello, world!"])
  })
)
```

## Simulation

`bun run sim` runs the model tests in [`test/sim/`](../test/sim) with [tear]. It starts the calls to a service together and changes the order of the fibers in each of 1000 runs, so it finds a race that one fiber order hides. A failure prints a token that repeats the run.

## To do

- [ ] Report data that has no [Schema]. Today a plain `interface` for the data of the program gets no report.
- [ ] Report the generator of an [`Effect.fn`] that has no [`Effect.fn.Return`] type. [`typescript/explicit-function-return-type`] does not check a function that is an argument.
- [ ] Ban a `class` outside [Effect], a `throw` and a loop. [Oxlint] has no `no-restricted-syntax`.
- [ ] Ban each disable comment. Today a comment can switch off [`eslint/no-warning-comments`] itself.
- [ ] Report a test that returns an [Effect] effect and does not run it. The [Effect rule][effect rules] for this problem knows only [Vitest].
- [ ] Count a file that no test loads in the [coverage].

[Bun]: https://bun.com
[`bun fmt`]: https://bun.com/docs/format
[`bun test`]: https://bun.com/docs/test
[coverage]: https://bun.com/docs/test/code-coverage
[Effect]: https://effect.website
[effect rules]: https://github.com/Effect-TS/tsgo/tree/main/docs/rules
[Schema]: https://effect.website/docs/v4/schema/introduction
[`Effect.fn`]: https://effect.website/docs/v4/api/effect/Effect#fn-variable
[`Effect.fn.Return`]: https://effect.website/docs/v4/api/effect/Effect#fn-namespace
[`Layer`]: https://effect.website/docs/v4/api/effect/Layer
[`TestClock`]: https://effect.website/docs/v4/api/effect/testing/TestClock
[`TestConsole`]: https://effect.website/docs/v4/api/effect/testing/TestConsole
[Oxlint]: https://oxc.rs/docs/guide/usage/linter
[`typescript/explicit-function-return-type`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-function-return-type.html
[`eslint/no-warning-comments`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-warning-comments.html
[TypeScript 7]: https://github.com/microsoft/typescript-go
[rev-dep]: https://rev-dep.com
[tear]: https://github.com/anomalyco/tear
[Vitest]: https://vitest.dev
