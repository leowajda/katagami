# Katagami

<picture>
  <source media="(prefers-color-scheme: light)" srcset="../art/genesis-white.svg">
  <img alt="型紙 Katagami" src="../art/genesis-dark.svg">
</picture>

Bun template for Effect v4 programs that agents write. Each check runs at its strictest setting: each Oxlint category except `nursery` is an error, so a rule that a new Oxlint version adds is on from its first day. Effect comes first: a general rule that reports correct Effect code is off. Each function has a written return type, the code has no comments, and each line that a test loads must run.

## Getting started

```sh
bun create leowajda/katagami my-program
```

| Command       | What it does                                                      |
| ------------- | ----------------------------------------------------------------- |
| `bun start`   | Runs `src/main.ts`                                                |
| `bun check`   | Runs each check in the table below and stops at the first failure |
| `bun run fix` | Applies the safe fixes of Oxlint, then formats                    |

## Checks

| Check     | Tool                                             | Configuration                      |
| --------- | ------------------------------------------------ | ---------------------------------- |
| Format    | [`bun fmt`](https://bun.com/docs/format)         | `[fmt]` in `bunfig.toml`           |
| Types     | The type check of Bun, with TypeScript 7         | `tsconfig.json`                    |
| Rules     | [Oxlint](https://oxc.rs/docs/guide/usage/linter) | `.oxlintrc.json`                   |
| Dead code | [knip](https://knip.dev)                         | `knip.jsonc`                       |
| Tests     | [`bun test`](https://bun.com/docs/test)          | `[test]` in `bunfig.toml`, `test/` |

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

`.oxlintrc.json` has only the exceptions. A comment above each one gives its reason.

## Tests

Bun cannot run an effect, so `test/lib/effect.ts` adds `it.effect` (test clock and test console), `it.live` (real clock and real console) and `tester(layer)` (a new copy of the layer for each test).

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

- [ ] Report data that has no Schema. Today a plain `interface` for the data of the program gets no report.
- [ ] Report the generator of an `Effect.fn` that has no `Effect.fn.Return` type. The rule for return types does not check a function that is an argument.
- [ ] Ban a `class` outside Effect, a `throw` and a loop.
- [ ] Ban each disable comment. Today a comment can switch off `eslint/no-warning-comments` itself.
- [ ] Report a test that returns an effect and does not run it. The Effect rule for this problem knows only vitest.
- [ ] Count a file that no test loads in the coverage.
