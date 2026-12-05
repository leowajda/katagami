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
| `typescript` | [typescript-eslint](https://typescript-eslint.io/rules/)                                               | 104 of 111 |
| `eslint`     | [ESLint](https://eslint.org/docs/latest/rules/)                                                        | 169 of 183 |
| `unicorn`    | [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn)                         | 127 of 137 |
| `import`     | [eslint-plugin-import](https://github.com/import-js/eslint-plugin-import)                              | 24 of 31   |
| `promise`    | [eslint-plugin-promise](https://github.com/eslint-community/eslint-plugin-promise)                     | 12 of 15   |
| `node`       | [eslint-plugin-n](https://github.com/eslint-community/eslint-plugin-n)                                 | 10 of 11   |
| `oxc`        | [Oxlint's own rules](https://oxc.rs/docs/guide/usage/linter/rules.html)                                | 24 of 27   |

In total, 622 of 670 rules are on, with Oxlint 1.96.0 and `@effect/tsgo` 0.74.4. `.oxlintrc.json` has only the exceptions: 48 rules that are off and 13 rules with an option. The three tables below give the reason for each exception. Each rule name is a link to the description of the rule.

### Off because of a different rule

A rule that is on, or the formatter, reports the same code or asks for the opposite.

| Off                                              | On                                           | What the rule that is on does                               |
| ------------------------------------------------ | -------------------------------------------- | ----------------------------------------------------------- |
| [`effecttsgo/prefer-schema-over-json`]           | [`effecttsgo/global-json`]                   | Replaces it.                                                |
| [`typescript/explicit-module-boundary-types`]    | [`typescript/explicit-function-return-type`] | Reports the same code.                                      |
| [`typescript/no-empty-interface`]                | [`typescript/no-empty-object-type`]          | Replaces it.                                                |
| [`typescript/no-var-requires`]                   | [`typescript/no-require-imports`]            | Reports the same code.                                      |
| [`typescript/non-nullable-type-assertion-style`] | [`typescript/no-non-null-assertion`]         | Bans the `!` that it asks for.                              |
| [`typescript/promise-function-async`]            | [`effecttsgo/async-function`]                | Bans the `async` that it asks for.                          |
| [`typescript/require-await`]                     | [`effecttsgo/async-function`]                | Reports each `async` function.                              |
| [`eslint/arrow-body-style`]                      | [`effecttsgo/unnecessary-arrow-block`]       | Reports the same code.                                      |
| [`eslint/capitalized-comments`]                  | [`eslint/no-warning-comments`]               | Reports each comment.                                       |
| [`eslint/no-console`]                            | [`effecttsgo/global-console`]                | Reports the same code.                                      |
| [`eslint/no-duplicate-imports`]                  | [`import/consistent-type-specifier-style`]   | Asks for the second line, with `import type`, that it bans. |
| [`eslint/no-negated-condition`]                  | [`unicorn/no-negated-condition`]             | Reports the same code.                                      |
| [`eslint/no-ternary`]                            | [`unicorn/prefer-ternary`]                   | Asks for the ternary that it bans.                          |
| [`eslint/no-throw-literal`]                      | [`typescript/only-throw-error`]              | Reports the same code.                                      |
| [`eslint/prefer-promise-reject-errors`]          | [`typescript/prefer-promise-reject-errors`]  | Reports the same code.                                      |
| [`eslint/require-await`]                         | [`effecttsgo/async-function`]                | Reports each `async` function.                              |
| [`eslint/sort-imports`]                          | `bun fmt`                                    | Sorts the imports.                                          |
| [`unicorn/custom-error-definition`]              | [`effecttsgo/extends-native-error`]          | Reports each class that extends `Error`.                    |
| [`unicorn/no-anonymous-default-export`]          | [`import/no-default-export`]                 | Reports each default export.                                |
| [`unicorn/no-array-for-each`]                    | [`effecttsgo/prefer-effect-array`]           | Reports the same code.                                      |
| [`unicorn/no-nested-ternary`]                    | [`eslint/no-nested-ternary`]                 | Reports the same code.                                      |
| [`unicorn/number-literal-case`]                  | `bun fmt`                                    | Owns the case of a number.                                  |
| [`unicorn/prefer-top-level-await`]               | [`node/no-top-level-await`]                  | Bans the `await` that it asks for.                          |
| [`import/no-commonjs`]                           | [`unicorn/prefer-module`]                    | Reports the same code.                                      |
| [`import/no-named-export`]                       | [`import/no-default-export`]                 | Bans the default export that it asks for.                   |
| [`import/prefer-default-export`]                 | [`import/no-default-export`]                 | Bans the default export that it asks for.                   |
| [`promise/avoid-new`]                            | [`effecttsgo/new-promise`]                   | Reports the same code.                                      |
| [`node/no-process-env`]                          | [`effecttsgo/process-env`]                   | Reports the same code.                                      |
| [`oxc/no-async-await`]                           | [`effecttsgo/async-function`]                | Reports each `async` function.                              |
| [`oxc/no-rest-spread-properties`]                | [`eslint/prefer-object-spread`]              | Asks for the spread that it bans.                           |

### Off by choice

The rule reports code that the template accepts.

| Rule                                              | Why                                                                                                                     |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [`effecttsgo/api-stability-leak`]                 | It is for the makers of a library: it compares the `@stability` tags of the exports.                                    |
| [`effecttsgo/missing-pipeable-signature`]         | It asks for a second, pipeable signature on each exported function, as the Effect library has.                          |
| [`typescript/prefer-readonly-parameter-types`]    | It reports each parameter with a type of Effect, such as `Effect`, `Layer` or `Option`.                                 |
| [`eslint/max-classes-per-file`]                   | A module has a service or a Schema class together with its error classes.                                               |
| [`eslint/no-magic-numbers`]                       | A number is the argument of a function that names it: `Duration.seconds(30)`.                                           |
| [`eslint/no-redeclare`]                           | A Schema and its type have one name.                                                                                    |
| [`eslint/sort-keys`]                              | The fields of a Schema have the order of the encoded value.                                                             |
| [`unicorn/max-nested-calls`]                      | A Schema has calls inside calls: `Schema.Array(Schema.Option(...))`.                                                    |
| [`unicorn/no-array-method-this-argument`]         | It takes the function in `Array.map(users, format)` for a `this` argument.                                              |
| [`unicorn/no-array-reduce`]                       | It reports the `Array.reduce` of Effect.                                                                                |
| [`unicorn/throw-new-error`]                       | It takes a class that extends `Schema.TaggedError` for an error with no `new`.                                          |
| [`import/exports-last`], [`import/group-exports`] | Each name has its `export` at its declaration.                                                                          |
| [`import/no-nodejs-modules`]                      | A program can import a Node module that Effect does not replace. [`effecttsgo/node-builtin-import`] reports the others. |
| [`import/no-relative-parent-imports`]             | A test imports the program from `../src`.                                                                               |
| [`promise/prefer-await-to-callbacks`]             | It takes `Effect.catch((error) => ...)` for a Node callback.                                                            |
| [`promise/prefer-await-to-then`]                  | It takes `Effect.catch(...)` for the `catch` of a promise.                                                              |
| [`oxc/no-optional-chaining`]                      | It is for old runtimes. Bun has `?.`.                                                                                   |

### On with an option

| Rule                                         | Why                                                                                                                   |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [`typescript/array-type`]                    | It asks for `Array<A>` and `ReadonlyArray<A>`, as the Effect code base writes them.                                   |
| [`typescript/explicit-member-accessibility`] | The default asks for `public` on each member. The option bans the word.                                               |
| [`typescript/no-empty-object-type`]          | It permits an interface that names the type of a Schema: `interface User extends Schema.Schema.Type<typeof User> {}`. |
| [`typescript/no-namespace`]                  | It permits `declare namespace`, which holds only types.                                                               |
| [`eslint/func-names`]                        | It permits a generator with no name: `Effect.gen(function* () { ... })`.                                              |
| [`eslint/id-length`]                         | It permits `_`, a type parameter such as `A`, `E` or `R`, and the field names of the data.                            |
| [`eslint/new-cap`]                           | It permits a call with a capital letter: `Schema.Struct(...)`.                                                        |
| [`eslint/no-param-reassign`]                 | It is stricter than the default: a function does not change a property of its parameter.                              |
| [`eslint/no-underscore-dangle`]              | It permits `_tag`, the name that Effect gives to the tag of a value.                                                  |
| [`eslint/no-use-before-define`]              | It permits a function that names a class or a constant from below it: `Schema.suspend(() => File)`.                   |
| [`eslint/no-warning-comments`]               | The empty term is in each comment, so the rule reports each comment.                                                  |
| [`eslint/one-var`]                           | It asks for one `const` for each name. The default asks for one `const` for a scope.                                  |
| [`unicorn/filename-case`]                    | It permits a module with the name of its class: `Hello.ts`.                                                           |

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

Agents write most of the code today. The quality of their work is much better in a playground with strict rules, because a check that fails tells an agent what to correct. Katagami is such a playground. Thus each tool runs at its strictest setting. This includes `restriction`, a category that the makers of Oxlint advise against as a whole. A rule that a new version of Oxlint adds is on from its first day.

The template is an opinionated answer to this problem: it relies on Effect. Schema models the data, and the effect system models the business problem, with each error and each dependency of a step in its type. Thus Effect comes first. When a general rule reports correct Effect code, the rule goes off. When a general rule and an Effect rule report the same code, the Effect rule stays, because its message names the Effect API to use. A rule goes off only after a run on a small piece of code shows the conflict.

Each check comes from a tool that other people maintain. The template has no rules of its own, no generator and no framework. One tool owns one job: Oxlint reports the Effect diagnostics, so the editor and the type check do not repeat them. Where Bun has a command, the template uses it. The format is the one of the Effect code base.

The code says what it does. A function has a written return type, so a change of its result is a visible change. The code has no comments: it is the source of truth, so a name must say what a comment would say. Oxlint has no rule for this, so `eslint/no-warning-comments` has an empty term and reports each comment. The ban is for code: `tsconfig.json`, `bunfig.toml` and `knip.jsonc` keep a short comment where an option needs a reason.

## Gaps

The template does not do these checks.

- **Data with no Schema.** No rule reports a plain `interface` for the data of the program. The rules close only the shortcuts: a cast, `any` and `JSON.parse`.
- **A return type on `Effect.fn`.** The rule for return types takes a function that is an argument for a typed function. Thus it does not report the generator of an `Effect.fn`.
- **Syntax bans.** Oxlint has no rule that bans a `class` outside Effect, a `throw` or a loop.
- **Disable comments.** A comment that switches off `eslint/no-warning-comments` gets no report.
- **A test that does not run its effect.** The Effect rule for this problem knows only vitest.
- **A file that no test loads.** The coverage of Bun does not count it.
- **Folder zones.** `eslint/no-restricted-imports` can ban an import path for a group of files. Each program has its own zones, so the template sets none.

[`effecttsgo/api-stability-leak`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/api-stability-leak.md
[`effecttsgo/async-function`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/async-function.md
[`effecttsgo/extends-native-error`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/extends-native-error.md
[`effecttsgo/global-console`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/global-console.md
[`effecttsgo/global-json`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/global-json.md
[`effecttsgo/missing-pipeable-signature`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/missing-pipeable-signature.md
[`effecttsgo/new-promise`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/new-promise.md
[`effecttsgo/node-builtin-import`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/node-builtin-import.md
[`effecttsgo/prefer-effect-array`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/prefer-effect-array.md
[`effecttsgo/prefer-schema-over-json`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/prefer-schema-over-json.md
[`effecttsgo/process-env`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/process-env.md
[`effecttsgo/unnecessary-arrow-block`]: https://github.com/Effect-TS/tsgo/blob/main/docs/rules/unnecessary-arrow-block.md
[`typescript/array-type`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/array-type.html
[`typescript/explicit-function-return-type`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-function-return-type.html
[`typescript/explicit-member-accessibility`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-member-accessibility.html
[`typescript/explicit-module-boundary-types`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-module-boundary-types.html
[`typescript/no-empty-interface`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-empty-interface.html
[`typescript/no-empty-object-type`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-empty-object-type.html
[`typescript/no-namespace`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-namespace.html
[`typescript/no-non-null-assertion`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-non-null-assertion.html
[`typescript/no-require-imports`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-require-imports.html
[`typescript/no-var-requires`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-var-requires.html
[`typescript/non-nullable-type-assertion-style`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/non-nullable-type-assertion-style.html
[`typescript/only-throw-error`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/only-throw-error.html
[`typescript/prefer-promise-reject-errors`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-promise-reject-errors.html
[`typescript/prefer-readonly-parameter-types`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-readonly-parameter-types.html
[`typescript/promise-function-async`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/promise-function-async.html
[`typescript/require-await`]: https://oxc.rs/docs/guide/usage/linter/rules/typescript/require-await.html
[`eslint/arrow-body-style`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/arrow-body-style.html
[`eslint/capitalized-comments`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/capitalized-comments.html
[`eslint/func-names`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/func-names.html
[`eslint/id-length`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/id-length.html
[`eslint/max-classes-per-file`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-classes-per-file.html
[`eslint/new-cap`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/new-cap.html
[`eslint/no-console`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-console.html
[`eslint/no-duplicate-imports`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-duplicate-imports.html
[`eslint/no-magic-numbers`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-magic-numbers.html
[`eslint/no-negated-condition`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-negated-condition.html
[`eslint/no-nested-ternary`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-nested-ternary.html
[`eslint/no-param-reassign`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-param-reassign.html
[`eslint/no-redeclare`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-redeclare.html
[`eslint/no-ternary`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-ternary.html
[`eslint/no-throw-literal`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-throw-literal.html
[`eslint/no-underscore-dangle`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-underscore-dangle.html
[`eslint/no-use-before-define`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-use-before-define.html
[`eslint/no-warning-comments`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-warning-comments.html
[`eslint/one-var`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/one-var.html
[`eslint/prefer-object-spread`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-object-spread.html
[`eslint/prefer-promise-reject-errors`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-promise-reject-errors.html
[`eslint/require-await`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/require-await.html
[`eslint/sort-imports`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-imports.html
[`eslint/sort-keys`]: https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-keys.html
[`unicorn/custom-error-definition`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/custom-error-definition.html
[`unicorn/filename-case`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/filename-case.html
[`unicorn/max-nested-calls`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/max-nested-calls.html
[`unicorn/no-anonymous-default-export`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-anonymous-default-export.html
[`unicorn/no-array-for-each`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-for-each.html
[`unicorn/no-array-method-this-argument`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-method-this-argument.html
[`unicorn/no-array-reduce`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-reduce.html
[`unicorn/no-negated-condition`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-negated-condition.html
[`unicorn/no-nested-ternary`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-nested-ternary.html
[`unicorn/number-literal-case`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/number-literal-case.html
[`unicorn/prefer-module`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-module.html
[`unicorn/prefer-ternary`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-ternary.html
[`unicorn/prefer-top-level-await`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-top-level-await.html
[`unicorn/throw-new-error`]: https://oxc.rs/docs/guide/usage/linter/rules/unicorn/throw-new-error.html
[`import/consistent-type-specifier-style`]: https://oxc.rs/docs/guide/usage/linter/rules/import/consistent-type-specifier-style.html
[`import/exports-last`]: https://oxc.rs/docs/guide/usage/linter/rules/import/exports-last.html
[`import/group-exports`]: https://oxc.rs/docs/guide/usage/linter/rules/import/group-exports.html
[`import/no-commonjs`]: https://oxc.rs/docs/guide/usage/linter/rules/import/no-commonjs.html
[`import/no-default-export`]: https://oxc.rs/docs/guide/usage/linter/rules/import/no-default-export.html
[`import/no-named-export`]: https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-export.html
[`import/no-nodejs-modules`]: https://oxc.rs/docs/guide/usage/linter/rules/import/no-nodejs-modules.html
[`import/no-relative-parent-imports`]: https://oxc.rs/docs/guide/usage/linter/rules/import/no-relative-parent-imports.html
[`import/prefer-default-export`]: https://oxc.rs/docs/guide/usage/linter/rules/import/prefer-default-export.html
[`promise/avoid-new`]: https://oxc.rs/docs/guide/usage/linter/rules/promise/avoid-new.html
[`promise/prefer-await-to-callbacks`]: https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-await-to-callbacks.html
[`promise/prefer-await-to-then`]: https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-await-to-then.html
[`node/no-process-env`]: https://oxc.rs/docs/guide/usage/linter/rules/node/no-process-env.html
[`node/no-top-level-await`]: https://oxc.rs/docs/guide/usage/linter/rules/node/no-top-level-await.html
[`oxc/no-async-await`]: https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-async-await.html
[`oxc/no-optional-chaining`]: https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-optional-chaining.html
[`oxc/no-rest-spread-properties`]: https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-rest-spread-properties.html
