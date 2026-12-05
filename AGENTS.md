# Agent guide

This project is an Effect program for Bun, from the Katagami template. `bun check` is the one gate: the work is complete only when it passes.

The diagram is the map. Each `##` text gives a purpose or a rule. Each `%%` line gives the documentation of the tool that the next lines name.

```mermaid
---
config:
  treeView:
    showIcons: true
---
treeView-beta
    %% Effect guide: node_modules/effect/AGENTS.md
    %% Effect examples: node_modules/effect/ai-docs/src/index.md
    src/ :::highlight ## the program: Effect makes its data, its errors and its services
        Hello.ts ## example: a service is a Context.Service class with a static layer
        main.ts ## the only file that provides layers and calls runMain
    %% Bun test runner: https://bun.com/docs/test
    test/ ## each line and each function of a file that a test loads must run in a test
        lib/
            effect.ts ## it.effect (test clock, test console), it.live (real clock, real console), tester (the services of a layer, new for each test)
            effect.test.ts ## the tests of the helper
        Hello.test.ts ## example: a test of a service with its layer
    %% GitHub Actions: https://docs.github.com/actions
    %% Dependabot: https://docs.github.com/code-security/dependabot
    .github/ ## CI runs bun ci, bun audit and bun check; Dependabot proposes updates
    .gitignore
    %% Oxlint configuration: https://oxc.rs/docs/guide/usage/linter/config.html
    %% Oxlint rules: https://oxc.rs/docs/guide/usage/linter/rules.html
    %% Effect rules: https://github.com/Effect-TS/tsgo/tree/main/docs/rules
    .oxlintrc.json ## the rules: each category is on, and each line is an exception with its reason, in the block of its family
    AGENTS.md
    LICENSE.md ## the GNU Affero General Public License, version 3
    bun.lock ## the exact version of each package
    %% Bun configuration: https://bun.com/docs/runtime/bunfig
    %% bun fmt: https://bun.com/docs/format
    bunfig.toml ## exact versions, isolated linker, no install at run time, random test order, full coverage, format options
    %% knip: https://knip.dev/reference/configuration
    knip.jsonc ## dead code: each file, each export and each package must have a use
    package.json ## bun check runs the format check, the type check, Oxlint, knip and the tests; prepare adds the Effect rules to Oxlint after each install
    %% TypeScript options: https://www.typescriptlang.org/tsconfig/
    %% Options of the Effect rules: https://github.com/Effect-TS/tsgo#plugin-options
    tsconfig.json ## strict types, and the options of the Effect rules
```

## How to work

1. Read `node_modules/effect/AGENTS.md` before you write Effect code. When that guide and a rule disagree, the rule wins.
2. Write the code and its test. Run `bun run fix`, then `bun check`.
3. Read each report. It names the rule, and an Effect rule also names the API to use. Change the code.
4. Do not switch a rule off, do not weaken an option, and do not add a comment that switches a rule off. A message can propose such a comment: do not add it. The list of unstable APIs is the one list that you can extend (see below).
5. Stop and ask when a rule blocks correct code. An exception is a decision of a person, with its reason in `.oxlintrc.json`.

## The forms that the rules expect

- **Imports.** Import from `"effect"` in one form: `import { Effect } from "effect"`. Put each `import type` on its own line.
- **Functions.** Write a function that returns an effect as `Effect.fn("name")(function* () { ... })`.
- **Return types.** Write the return type of each function. No rule checks the generator of an `Effect.fn`, so give it the type `Effect.fn.Return<A, E, R>` yourself.
- **Comments.** Do not write a comment in the code. The code is the source of truth: put the meaning into a name.
- **Data.** Describe each value that enters or leaves the program with a Schema. Give each identifier a brand.
- **Errors.** Write an error as a `Schema.TaggedError` class. Do not use `throw`. Do not write a class that extends `Error`.
- **Absence.** Use `Option` for a value that can be absent. Do not use `null` or `undefined`.
- **Services.** Write a service as a `Context.Service` class. Its key is the name of the class, and its layer is a static property.
- **Entry.** Provide layers and run the program only in `src/main.ts`.
- **Platform.** Get the platform through Effect: `Effect.log` or `Console`, `Clock` or `DateTime`, `Config`, `HttpClient`, `FileSystem`. Do not use `console`, `Date`, `process.env`, `fetch`, `node:fs`, `async` or `Promise`.
- **Bun.** Use Bun as the runtime and as the tool: `bun test`, `bun check`, `bun fmt`, `bun install`. Reach a Bun API through `@effect/platform-bun`.
- **Tests.** Write a test of an effect with `it.effect` from `test/lib/effect.ts`. When the effect needs services, make a tester for them: `const it = tester(layer)`. When a file has two testers, give each a name of its own.
- **Unstable API.** The list `allowedUnstableApis` in `tsconfig.json` is the record of each unstable API of Effect that the program uses. Add one entry for each API, and tell the person.
