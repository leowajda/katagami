# Katagami

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../art/genesis-white.svg">
  <img alt="型紙 Katagami" src="../art/genesis-dark.svg">
</picture>
<br>
<br>

[Bun] template for [Effect] programs that agents write. Each check runs at its strictest setting: each [Oxlint] [category] except `nursery` is an error, so a rule that a new Oxlint version adds is on from its first day. Effect comes first: a general rule that reports correct Effect code is off. Each function has a written return type, the code has no comments, and each line that a test loads must run ([coverage]).

## Getting started

```sh
bun create leowajda/katagami my-program
```

| Command       | What it does                                                      |
| ------------- | ----------------------------------------------------------------- |
| `bun start`   | Runs [`src/main.ts`](../src/main.ts)                              |
| `bun check`   | Runs each check in the table below and stops at the first failure |
| `bun run fix` | Applies the safe fixes of [Oxlint], then formats with [`bun fmt`] |

## Checks

| Check     | Tool                                                   | Configuration                                                   |
| --------- | ------------------------------------------------------ | --------------------------------------------------------------- |
| Format    | [`bun fmt`]                                            | `[fmt]` in [`bunfig.toml`](../bunfig.toml)                      |
| Types     | `bun check`, the type check of Bun with [TypeScript 7] | [`tsconfig.json`](../tsconfig.json)                             |
| Rules     | [Oxlint]                                               | [`.oxlintrc.json`](../.oxlintrc.json)                           |
| Dead code | [knip]                                                 | [`knip.jsonc`](../knip.jsonc)                                   |
| Tests     | [`bun test`]                                           | `[test]` in [`bunfig.toml`](../bunfig.toml), [`test/`](../test) |

## Rules

| Family       | Source                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| `effecttsgo` | [`@effect/tsgo`](https://github.com/Effect-TS/tsgo/tree/main/docs/rules), the rules of the Effect team |
| `typescript` | [typescript-eslint](https://typescript-eslint.io/rules/)                                               |
| `eslint`     | [ESLint](https://eslint.org/docs/latest/rules/)                                                        |
| `unicorn`    | [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn)                         |
| `import`     | [eslint-plugin-import](https://github.com/import-js/eslint-plugin-import)                              |
| `promise`    | [eslint-plugin-promise](https://github.com/eslint-community/eslint-plugin-promise)                     |
| `node`       | [eslint-plugin-n](https://github.com/eslint-community/eslint-plugin-n)                                 |
| `oxc`        | [Oxlint's own rules](https://oxc.rs/docs/guide/usage/linter/rules.html)                                |

[`.oxlintrc.json`](../.oxlintrc.json) has only the exceptions. A comment above each one gives its reason.

## Tests

[`bun test`] cannot run an effect, so [`test/lib/effect.ts`](../test/lib/effect.ts) adds `it.effect` (test clock and test console), `it.live` (real clock and real console) and `tester(layer)` (a new copy of the layer for each test).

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

## To do

- [ ] Report data that has no [Schema]. Today a plain `interface` for the data of the program gets no report.
- [ ] Report the generator of an `Effect.fn` that has no `Effect.fn.Return` type. The rule for return types does not check a function that is an argument.
- [ ] Ban a `class` outside Effect, a `throw` and a loop.
- [ ] Ban each disable comment. Today a comment can switch off [`eslint/no-warning-comments`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-warning-comments.html) itself.
- [ ] Report a test that returns an effect and does not run it. The Effect rule for this problem knows only [Vitest].
- [ ] Count a file that no test loads in the coverage.

[Bun]: https://bun.com
[Effect]: https://effect.website
[Oxlint]: https://oxc.rs/docs/guide/usage/linter
[category]: https://oxc.rs/docs/guide/usage/linter/config.html
[coverage]: https://bun.com/docs/test/code-coverage
[`bun fmt`]: https://bun.com/docs/format
[`bun test`]: https://bun.com/docs/test
[TypeScript 7]: https://github.com/microsoft/typescript-go
[knip]: https://knip.dev
[Schema]: https://effect.website/docs/v4/schema/introduction
[Vitest]: https://vitest.dev
