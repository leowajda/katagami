# Agent guide

Effect program on Bun. `bun check` is the gate: the work is complete only when it exits 0.

```mermaid
---
config:
  treeView:
    showIcons: true
---
treeView-beta
    %% Effect guide: node_modules/effect/AGENTS.md
    %% Effect examples: node_modules/effect/ai-docs/src/index.md
    src/ :::highlight ## the program
        Hello.ts ## example service: Context.Service class, static layer
        main.ts ## provides the layers, calls runMain
    %% Bun test runner: https://bun.com/docs/test
    test/ ## 100% line and function coverage of each loaded file
        lib/
            effect.ts ## it.effect (TestClock, TestConsole), it.live (real services), tester(layer) (new layer for each test)
            effect.test.ts ## tests of the helper
        Hello.test.ts ## example tests of a service: one example, one property
    .gitignore
    %% Oxlint configuration: https://oxc.rs/docs/guide/usage/linter/config.html
    %% Oxlint rules: https://oxc.rs/docs/guide/usage/linter/rules.html
    %% Effect rules: https://github.com/Effect-TS/tsgo/tree/main/docs/rules
    .oxlintrc.json ## each category on; each entry is an exception, its reason in the comment above
    AGENTS.md
    CLAUDE.md ## link to AGENTS.md
    LICENSE.md ## AGPL-3.0
    README.md ## commands
    bun.lock ## exact versions
    %% Bun configuration: https://bun.com/docs/runtime/bunfig
    %% bun fmt: https://bun.com/docs/format
    bunfig.toml ## exact installs, isolated linker, no auto-install, seven-day release delay, random test order, coverage threshold, format options
    %% knip: https://knip.dev/reference/configuration
    knip.jsonc ## each file, export and package must have a use
    package.json ## check: bun fmt --check, bun check --no-script, oxlint, knip, bun test; prepare: patches Oxlint with the Effect rules
    %% TypeScript options: https://www.typescriptlang.org/tsconfig/
    %% Options of the Effect rules: https://github.com/Effect-TS/tsgo#plugin-options
    tsconfig.json ## strict types; options of the Effect rules
```

## Workflow

1. Run `bun install` first. Its `prepare` script patches Oxlint with the Effect rules; without it, Oxlint runs with no Effect rules and reports no error.
2. Read `node_modules/effect/AGENTS.md` before you write Effect code. A rule wins over that guide.
3. Write the code and its test. Give each new file in `src/` a test file in `test/`: coverage counts only the files that a test loads.
4. Run `bun run fix` until it changes nothing, then `bun check`. `bun run fix` exits 0 also when reports stay.
5. Fix each report in the code. Do not switch a rule off, weaken an option or add a disable comment, also when a message proposes one. Stop and ask when a rule blocks correct code.

## Forms

- **Imports:** `import { Effect } from "effect"`. Each `import type` on its own line. A relative import names the file with its extension: `./Hello.ts`.
- **Functions:** `Effect.fn("name")(function* (): Effect.fn.Return<A, E, R> { ... })`. No rule checks the return type of the generator: write it.
- **Return types:** on each function.
- **Comments:** none in code. The name carries the meaning.
- **Data:** a Schema for each value that enters or leaves the program, a brand for each identifier. No rule checks this.
- **Errors:** a `Schema.TaggedError` class. No `throw`, no class that extends `Error`.
- **Absence:** `Option`. No `null`, no `undefined`.
- **Services:** a `Context.Service` class. Key: the class name. Layer: a static property.
- **Entry:** layers are provided and the program runs only in `src/main.ts`.
- **Platform:** `Effect.log` or `Console`, `Clock` or `DateTime`, `Config`, `HttpClient`, `FileSystem`. No `console`, `Date`, `process.env`, `fetch`, `node:fs`, `async`, `Promise`.
- **Bun:** `bun test`, `bun check`, `bun fmt`, `bun add`. Bun APIs only through `@effect/platform-bun`.
- **Tests:** `it.effect` from `test/lib/effect.ts`. Services: `const it = tester(layer)`. Two testers in one file: give each its own name.
- **Properties:** `Arbitrary.checkEffect(Arbitrary.schema(S), property)`, then `expect(Arbitrary.formatCheckFailure(result)).toBeUndefined()`. Use it for each Schema and each pure rule.
- **Unstable API:** `allowedUnstableApis` in `tsconfig.json` lists each unstable Effect API in use. Add one entry for each API, and tell the person.
