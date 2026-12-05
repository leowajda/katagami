# Katagami

Katagami (型紙) are Japanese paper stencils. A dyer cuts a pattern into the paper one time and then prints it on many lengths of cloth.

This repository is such a stencil: a template for an [Effect](https://effect.website) program that runs on [Bun](https://bun.com). It is configuration and one small example. A new project has strict types, strict rules, one format and tests from its first commit.

## Use

```sh
bun create leowajda/katagami my-program
cd my-program
bun check
```

| Command       | It does                                                           |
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

CI on GitHub runs `bun ci`, `bun audit` and `bun check`.

## Rules

Oxlint runs eight families of rules. Each [category](https://oxc.rs/docs/guide/usage/linter/config.html) is on for each family. Only `nursery` is off: its rules are not stable. A report is always an error.

| Family       | Rules from                                                                                             | Rules on   |
| ------------ | ------------------------------------------------------------------------------------------------------ | ---------- |
| `effecttsgo` | [`@effect/tsgo`](https://github.com/Effect-TS/tsgo/tree/main/docs/rules), the rules of the Effect team | 152 of 155 |
| `typescript` | [typescript-eslint](https://typescript-eslint.io/rules/)                                               | 103 of 111 |
| `eslint`     | [ESLint](https://eslint.org/docs/latest/rules/)                                                        | 169 of 183 |
| `unicorn`    | [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn)                         | 127 of 137 |
| `import`     | [eslint-plugin-import](https://github.com/import-js/eslint-plugin-import)                              | 24 of 31   |
| `promise`    | [eslint-plugin-promise](https://github.com/eslint-community/eslint-plugin-promise)                     | 12 of 15   |
| `node`       | [eslint-plugin-n](https://github.com/eslint-community/eslint-plugin-n)                                 | 10 of 11   |
| `oxc`        | [Oxlint's own rules](https://oxc.rs/docs/guide/usage/linter/rules.html)                                | 24 of 27   |

In total, 621 of 670 rules are on, with Oxlint 1.96.0 and `@effect/tsgo` 0.74.4. `.oxlintrc.json` has only the exceptions: the 49 rules below, and 13 rules with an option.

### Rules that are off

| Rule                                                                                    | Why                                                                              |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `effecttsgo/api-stability-leak`, `effecttsgo/missing-pipeable-signature`                | They check the public API of a library.                                          |
| `effecttsgo/prefer-schema-over-json`                                                    | `effecttsgo/global-json` replaces it.                                            |
| `typescript/explicit-function-return-type`, `typescript/explicit-module-boundary-types` | The compiler infers the types of an effect. A written type repeats them.         |
| `typescript/no-empty-interface`                                                         | `typescript/no-empty-object-type` replaces it.                                   |
| `typescript/no-var-requires`                                                            | `typescript/no-require-imports` reports the same code.                           |
| `typescript/non-nullable-type-assertion-style`                                          | It asks for `!`, and `typescript/no-non-null-assertion` bans `!`.                |
| `typescript/prefer-readonly-parameter-types`                                            | It reports each parameter that is an effect.                                     |
| `typescript/promise-function-async`                                                     | It asks for `async`, and `effecttsgo/async-function` bans `async`.               |
| `typescript/require-await`                                                              | `effecttsgo/async-function` bans each `async` function.                          |
| `eslint/arrow-body-style`                                                               | `effecttsgo/unnecessary-arrow-block` reports the same code.                      |
| `eslint/capitalized-comments`                                                           | `eslint/no-warning-comments` bans each comment.                                  |
| `eslint/max-classes-per-file`                                                           | A module has a service or a Schema class together with its error classes.        |
| `eslint/no-console`                                                                     | `effecttsgo/global-console` reports the same code.                               |
| `eslint/no-duplicate-imports`                                                           | `import/consistent-type-specifier-style` asks for `import type` on its own line. |
| `eslint/no-magic-numbers`                                                               | A number is the argument of a function that names it: `Duration.seconds(30)`.    |
| `eslint/no-negated-condition`                                                           | `unicorn/no-negated-condition` reports the same code.                            |
| `eslint/no-redeclare`                                                                   | A Schema and its type have one name.                                             |
| `eslint/no-ternary`                                                                     | It bans the ternary, and `unicorn/prefer-ternary` asks for it.                   |
| `eslint/no-throw-literal`                                                               | `typescript/only-throw-error` reports the same code.                             |
| `eslint/prefer-promise-reject-errors`                                                   | `typescript/prefer-promise-reject-errors` reports the same code.                 |
| `eslint/require-await`                                                                  | `effecttsgo/async-function` bans each `async` function.                          |
| `eslint/sort-imports`                                                                   | `bun fmt` sorts the imports.                                                     |
| `eslint/sort-keys`                                                                      | The fields of a Schema have the order of the encoded value.                      |
| `unicorn/custom-error-definition`                                                       | `effecttsgo/extends-native-error` bans a class that extends `Error`.             |
| `unicorn/max-nested-calls`                                                              | A Schema has calls inside calls: `Schema.Array(Schema.Option(...))`.             |
| `unicorn/no-anonymous-default-export`                                                   | `import/no-default-export` bans each default export.                             |
| `unicorn/no-array-for-each`                                                             | `effecttsgo/prefer-effect-array` reports the same code.                          |
| `unicorn/no-array-method-this-argument`                                                 | It takes the function in `Array.map(users, format)` for a `this` argument.       |
| `unicorn/no-array-reduce`                                                               | It reports the `Array.reduce` of Effect.                                         |
| `unicorn/no-nested-ternary`                                                             | `eslint/no-nested-ternary` reports the same code.                                |
| `unicorn/number-literal-case`                                                           | `bun fmt` owns the case of a number.                                             |
| `unicorn/prefer-top-level-await`                                                        | It asks for `await` at the top of a file, and `node/no-top-level-await` bans it. |
| `unicorn/throw-new-error`                                                               | It takes a class that extends `Schema.TaggedError` for an error with no `new`.   |
| `import/exports-last`, `import/group-exports`                                           | Each name has its `export` at its declaration.                                   |
| `import/no-commonjs`                                                                    | `unicorn/prefer-module` reports the same code.                                   |
| `import/no-named-export`, `import/no-nodejs-modules`                                    | `effecttsgo/node-builtin-import` reports each Node module that Effect replaces.  |
| `import/no-relative-parent-imports`                                                     | A test imports the program from `../src`.                                        |
| `import/prefer-default-export`                                                          | They ask for a default export, and `import/no-default-export` bans it.           |
| `promise/avoid-new`                                                                     | `effecttsgo/new-promise` reports the same code.                                  |
| `promise/prefer-await-to-callbacks`                                                     | It takes `Effect.catch((error) => ...)` for a Node callback.                     |
| `promise/prefer-await-to-then`                                                          | It takes `Effect.catch(...)` for the `catch` of a promise.                       |
| `node/no-process-env`                                                                   | `effecttsgo/process-env` reports the same code.                                  |
| `oxc/no-async-await`                                                                    | `effecttsgo/async-function` bans each `async` function.                          |
| `oxc/no-optional-chaining`                                                              | It is for old runtimes. Bun has `?.`.                                            |
| `oxc/no-rest-spread-properties`                                                         | It bans the spread, and `eslint/prefer-object-spread` asks for it.               |

## Tests

`bun test` runs the tests in random order, and each line that a test loads must run. Bun cannot run an effect, so `test/lib/effect.ts` has one small helper.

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

`it.effect` gives the test a test clock and a test console, and `it.live` gives it the real ones. `tester(layer)` builds the layer again for each test.

## Decisions

Agents write most of the code in a project from this template. A check that fails tells an agent what to correct, so a strict check costs little. Thus each tool runs at its strictest setting. This includes `restriction`, a category that the makers of Oxlint advise against as a whole. A ban that does not fit becomes an exception with its reason. A rule that a new version of Oxlint adds is on from its first day.

Each check comes from a tool that other people maintain. The template has no rules of its own, no generator and no framework. One tool owns one job: Oxlint reports the Effect diagnostics, so the editor and the type check do not repeat them. Where Bun has a command, the template uses it.

Effect comes first. When a general rule reports correct Effect code, the rule goes off. When a general rule and an Effect rule report the same code, the Effect rule stays, because its message names the Effect API to use. A rule goes off only after a run on a small piece of code shows the conflict. The format is the one of the Effect code base.

The code has no comments: it is the source of truth, so a name must say what a comment would say. Oxlint has no rule for this, so `eslint/no-warning-comments` has an empty term and reports each comment. A configuration file keeps a short comment where an option needs a reason.

## Gaps

The template does not do these checks.

- **Syntax bans.** Oxlint has no rule that bans a `class` outside Effect, a `throw` or a loop.
- **Disable comments.** A comment that switches off `eslint/no-warning-comments` gets no report.
- **A test that does not run its effect.** The Effect rule for this problem knows only vitest.
- **A file that no test loads.** The coverage of Bun does not count it.
- **Folder zones.** `eslint/no-restricted-imports` can ban an import path for a group of files. Each program has its own zones, so the template sets none.
