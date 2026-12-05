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

In total, 622 of 670 rules are on, with Oxlint 1.96.0 and `@effect/tsgo` 0.74.4. `.oxlintrc.json` has only the exceptions: 48 rules that are off and 13 rules with an option. The two tables below give the reason for each exception. Each rule name is a link to the description of the rule.

### Off: conflict with a rule that is on

| Off                                              | On                                           |
| ------------------------------------------------ | -------------------------------------------- |
| **The rule that is on reports the same code**    |                                              |
| [`typescript/require-await`]                     | [`effecttsgo/async-function`]                |
| [`eslint/require-await`]                         | [`effecttsgo/async-function`]                |
| [`oxc/no-async-await`]                           | [`effecttsgo/async-function`]                |
| [`unicorn/custom-error-definition`]              | [`effecttsgo/extends-native-error`]          |
| [`eslint/no-console`]                            | [`effecttsgo/global-console`]                |
| [`promise/avoid-new`]                            | [`effecttsgo/new-promise`]                   |
| [`unicorn/no-array-for-each`]                    | [`effecttsgo/prefer-effect-array`]           |
| [`node/no-process-env`]                          | [`effecttsgo/process-env`]                   |
| [`eslint/arrow-body-style`]                      | [`effecttsgo/unnecessary-arrow-block`]       |
| [`typescript/explicit-module-boundary-types`]    | [`typescript/explicit-function-return-type`] |
| [`typescript/no-var-requires`]                   | [`typescript/no-require-imports`]            |
| [`eslint/no-throw-literal`]                      | [`typescript/only-throw-error`]              |
| [`eslint/prefer-promise-reject-errors`]          | [`typescript/prefer-promise-reject-errors`]  |
| [`unicorn/no-nested-ternary`]                    | [`eslint/no-nested-ternary`]                 |
| [`eslint/capitalized-comments`]                  | [`eslint/no-warning-comments`]               |
| [`eslint/no-negated-condition`]                  | [`unicorn/no-negated-condition`]             |
| [`import/no-commonjs`]                           | [`unicorn/prefer-module`]                    |
| [`unicorn/no-anonymous-default-export`]          | [`import/no-default-export`]                 |
| **The rule that is on asks for the opposite**    |                                              |
| [`typescript/promise-function-async`]            | [`effecttsgo/async-function`]                |
| [`typescript/non-nullable-type-assertion-style`] | [`typescript/no-non-null-assertion`]         |
| [`oxc/no-rest-spread-properties`]                | [`eslint/prefer-object-spread`]              |
| [`eslint/no-ternary`]                            | [`unicorn/prefer-ternary`]                   |
| [`eslint/no-duplicate-imports`]                  | [`import/consistent-type-specifier-style`]   |
| [`import/no-named-export`]                       | [`import/no-default-export`]                 |
| [`import/prefer-default-export`]                 | [`import/no-default-export`]                 |
| [`unicorn/prefer-top-level-await`]               | [`node/no-top-level-await`]                  |
| **The rule that is on replaces it**              |                                              |
| [`effecttsgo/prefer-schema-over-json`]           | [`effecttsgo/global-json`]                   |
| [`typescript/no-empty-interface`]                | [`typescript/no-empty-object-type`]          |
| **The formatter does the job**                   |                                              |
| [`eslint/sort-imports`]                          | `bun fmt`                                    |
| [`unicorn/number-literal-case`]                  | `bun fmt`                                    |

### Set by choice

**Off**: the rule does not run. **On**: the rule runs with an option that is not its default.

| Rule                                              | State   | Why                                                                                                                                                                                  |
| ------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`effecttsgo/api-stability-leak`]                 | **Off** | Reports a stable export that exposes a type with the tag `@stability experimental`. Only a published library has such tags.                                                          |
| [`effecttsgo/missing-pipeable-signature`]         | **Off** | Reports an exported function with no second signature for `pipe`. A library offers `f(self, x)` and `pipe(self, f(x))`; an application needs one form.                               |
| [`oxc/no-optional-chaining`]                      | **Off** | Reports each `?.` for a runtime that cannot parse it. Bun can.                                                                                                                       |
| [`typescript/prefer-readonly-parameter-types`]    | **Off** | Reports a parameter whose type is not read-only at each level. `Effect`, `Layer`, `Option` and `Schema` fail this test, and the code cannot change them.                             |
| [`unicorn/no-array-method-this-argument`]         | **Off** | Takes the second argument of `map` or `filter` for a `this` argument. In `Array.map(users, format)` of Effect, the second argument is the function.                                  |
| [`unicorn/no-array-reduce`]                       | **Off** | Reports each call with the name `reduce`. `Array.reduce` of Effect is the fold that Effect code uses in a `pipe`.                                                                    |
| [`unicorn/throw-new-error`]                       | **Off** | Takes the call in `extends Schema.TaggedError<NotFound>()(...)` for an error with no `new`. The call makes a class, not an error.                                                    |
| [`promise/prefer-await-to-callbacks`]             | **Off** | Takes a function with a parameter `error` for a Node callback and asks for `await`. `Effect.catch((error) => ...)` has this form.                                                    |
| [`promise/prefer-await-to-then`]                  | **Off** | Takes each method with the name `catch` for a promise method and asks for `await`. `Effect.catch(...)` is not a promise.                                                             |
| [`eslint/max-classes-per-file`]                   | **Off** | Reports a file with more than one class. A service, a `Schema.Class` and a `Schema.TaggedError` are classes, and one module holds a service with its errors.                         |
| [`eslint/no-magic-numbers`]                       | **Off** | Reports a number with no name. In Effect code the call gives the name: `Duration.seconds(30)`.                                                                                       |
| [`eslint/no-redeclare`]                           | **Off** | Reports two declarations with one name. A Schema and its type share a name on purpose: `const UserId = ...` and `type UserId = typeof UserId.Type`.                                  |
| [`eslint/sort-keys`]                              | **Off** | Reports object keys that are not in alphabetical order. The key order of a `Schema.Struct` is the field order of the encoded value.                                                  |
| [`unicorn/max-nested-calls`]                      | **Off** | Reports deeply nested calls. A Schema is a tree of calls: `Schema.Array(Schema.Option(Schema.Struct({ ... })))`.                                                                     |
| [`import/exports-last`], [`import/group-exports`] | **Off** | Ask for all exports in one block at the end of the file. Here each declaration has its own `export`, so a Schema and its type stay together.                                         |
| [`import/no-nodejs-modules`]                      | **Off** | Reports each import of a Node module. [`effecttsgo/node-builtin-import`] reports the modules that Effect replaces, such as `node:fs`; the others stay available.                     |
| [`import/no-relative-parent-imports`]             | **Off** | Reports an import path that starts with `../`. A test imports the program with `../src/...`.                                                                                         |
| [`typescript/array-type`]                         | **On**  | Asks for `Array<A>` and `ReadonlyArray<A>`, not `A[]` and `readonly A[]`: the form of the Effect code base.                                                                          |
| [`typescript/explicit-member-accessibility`]      | **On**  | The default asks for the word `public` on each member. The option bans it: a member is public with no word.                                                                          |
| [`typescript/no-empty-object-type`]               | **On**  | The default reports each empty interface. The option permits `interface User extends Schema.Schema.Type<typeof User> {}`, which names an inferred type.                              |
| [`typescript/no-namespace`]                       | **On**  | The default reports each `namespace`. The option permits `declare namespace`, which holds only types and emits no code.                                                              |
| [`eslint/func-names`]                             | **On**  | Each function expression must have a name. The option exempts a generator, which is the argument of `Effect.gen` or `Effect.fn`.                                                     |
| [`eslint/id-length`]                              | **On**  | The default reports each name of one character. The option permits `_`, a type parameter such as `A`, `E` or `R`, and property names, which the data gives.                          |
| [`eslint/new-cap`]                                | **On**  | The default reports a call of a capitalized name with no `new`. The option permits it: `Schema.Struct(...)` is such a call.                                                          |
| [`eslint/no-param-reassign`]                      | **On**  | Stricter than the default: it also reports an assignment to a property of a parameter, so a function cannot change its argument.                                                     |
| [`eslint/no-underscore-dangle`]                   | **On**  | The default reports a name that starts with `_`. The option permits `_tag`, the discriminant field of each tagged value in Effect.                                                   |
| [`eslint/no-use-before-define`]                   | **On**  | The default reports a use above the declaration. The option permits a function body that names a later class or constant, because the body runs later: `Schema.suspend(() => File)`. |
| [`eslint/no-warning-comments`]                    | **On**  | The default reports a comment with `todo` or `fixme`. The empty term matches each comment, so the rule bans all comments.                                                            |
| [`eslint/one-var`]                                | **On**  | The default asks for one `const` statement for all names of a scope. The option asks for one statement for each name.                                                                |
| [`unicorn/filename-case`]                         | **On**  | The default asks for kebab case. The option also permits Pascal case, so a module has the name of its class: `Hello.ts`.                                                             |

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

Agents write most of the code today. Their work is much better in a playground with strict rules, because a failed check tells an agent what to correct. Katagami is such a playground, so each tool runs at its strictest setting. This includes `restriction`, a category that the makers of Oxlint advise against as a whole. A rule that a new version of Oxlint adds is on from its first day.

The template is an opinionated answer to this problem: it relies on Effect. Schema models the data, and the effect system models the business problem, with each error and each dependency in a type. Thus Effect comes first: a general rule that reports correct Effect code goes off. The code is the source of truth, so a function has a written return type and the code has no comments.

## To do

No maintained tool does these checks today. Each one needs a rule or a tool of our own.

- [ ] Report data that has no Schema. Today a plain `interface` for the data of the program gets no report.
- [ ] Report the generator of an `Effect.fn` that has no `Effect.fn.Return` type. The rule for return types does not check a function that is an argument.
- [ ] Ban a `class` outside Effect, a `throw` and a loop.
- [ ] Ban each disable comment. Today a comment can switch off `eslint/no-warning-comments` itself.
- [ ] Report a test that returns an effect and does not run it. The Effect rule for this problem knows only vitest.
- [ ] Count a file that no test loads in the coverage.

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
