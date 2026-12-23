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
        %% tear: https://github.com/anomalyco/tear
        sim/ ## tests of bun run sim, not part of bun check
            Hello.tear.ts ## example model test of a service: tear starts the calls together and changes the order of the fibers
        Hello.test.ts ## example tests of a service: one example, one property
    .gitignore
    %% rev-dep: https://rev-dep.com/docs/config-based-checks/config-file-structure
    .rev-dep.config.jsonc ## dead code, packages and architecture; each choice has its reason in the comment above
    %% Oxlint configuration: https://oxc.rs/docs/guide/usage/linter/config.html
    %% Oxlint rules: https://oxc.rs/docs/guide/usage/linter/rules.html
    %% Effect rules: https://github.com/Effect-TS/tsgo/tree/main/docs/rules
    %% Code patterns: https://eslint.org/docs/latest/rules/no-restricted-syntax
    .oxlintrc.json ## each category on; each entry is an exception, its reason in the comment above
    AGENTS.md
    CLAUDE.md ## link to AGENTS.md
    LICENSE.md ## AGPL-3.0
    README.md ## commands; no title, and no sentence that starts with the name of the repository
    bun.lock ## exact versions
    %% Bun configuration: https://bun.com/docs/runtime/bunfig
    %% bun fmt: https://bun.com/docs/format
    bunfig.toml ## exact installs, isolated linker, no auto-install, seven-day release delay, random test order, coverage threshold, format options
    package.json ## check: a search for disable comments, bun fmt --check, bun check --no-script, oxlint, rev-dep, bun test with CI=true (no only, no new snapshot); sim: tear, 1000 random runs of each model test; rev-dep: the tool with its telemetry off; prepare: patches Oxlint with the Effect rules
    %% TypeScript options: https://www.typescriptlang.org/tsconfig/
    %% Options of the Effect rules: https://github.com/Effect-TS/tsgo#plugin-options
    tsconfig.json ## strict types; options of the Effect rules
```

## Workflow

1. Run `bun install` first. Its `prepare` script patches Oxlint with the Effect rules; without it, Oxlint stops with `Unknown plugin: 'effecttsgo'`.
2. Read `node_modules/effect/AGENTS.md` before you write Effect code. A rule wins over that guide.
3. Write the code and its test. Each file in `src/` except `main.ts` needs a test that loads it: without one, rev-dep reports it as an orphan file.
4. Run `bun run fix` until it changes nothing, then `bun check`. `bun run fix` exits 0 also when reports stay. Do not use `--fix-suggestions`: it can replace a typed error with a `TODO`.
5. Fix each report in the code. Do not switch a rule off, weaken an option or add a disable comment, also when a message proposes one. Do not add a snapshot or a baseline of rev-dep. Stop and ask when a rule blocks correct code.

## Forms

No rule checks these, so check them yourself: the name of an `Effect.fn`, `undefined` in a type, an error that is a plain string, and data with no Schema.

- **Imports:** `import { Effect } from "effect"`. Each `import type` on its own line. A relative import names the file with its extension: `./Hello.ts`.
- **Functions:** `Effect.fn("name")(function* (): Effect.fn.Return<A, E, R> { ... })`.
- **Return types:** on each function.
- **Comments:** none in code. The name carries the meaning.
- **Data:** a Schema for each value that enters or leaves the program, a brand for each identifier.
- **Errors:** a `Schema.TaggedError` class. No `throw`, no class that extends `Error`.
- **Absence:** `Option`. No `null`, no `undefined`. A test can write the `null` of a foreign format.
- **Services:** a `Context.Service` class. Key: the class name. Layer: a static property.
- **Entry:** layers are provided and the program runs only in `src/main.ts`. Only this file and the tests import `@effect/platform-bun`: a service asks for the Effect service, such as `FileSystem`, and `src/main.ts` provides the Bun layer. Only the tests import `bun:test` and `effect/testing`.
- **Architecture:** `src/` does not import `test/`, and no file imports `src/main.ts`. The import graph has no cycle, also not of types. When the program gets parts, add the boundary between them to `moduleBoundaries` in `.rev-dep.config.jsonc`, with a `name` that states the rule.
- **Import graph:** `bun rev-dep imported-by --file src/Hello.ts` lists the files that import a file. `bun rev-dep files --entry-point src/main.ts` lists the files that an entry point loads. Start rev-dep only with `bun rev-dep`: that script turns its telemetry off.
- **Platform:** `Effect.log` or `Console`, `Clock` or `DateTime`, `Config`, `HttpClient`, `FileSystem`. No `console`, `Date`, `process`, `import.meta.env`, `fetch`, `node:` module, `async`, `Promise`.
- **Bun:** `bun test`, `bun check`, `bun fmt`, `bun add`. Bun APIs only through `@effect/platform-bun`.
- **Tests:** `it.effect` from `test/lib/effect.ts`. A test with no `expect` fails. A type test is `expectTypeOf` at the top level of the file. Services: `const it = tester(layer)`. Two testers in one file: give each its own name.
- **Properties:** `Arbitrary.checkEffect(Arbitrary.schema(S), property)`, then `expect(Arbitrary.formatCheckFailure(result)).toBeUndefined()`. Use it for each Schema and each pure rule.
- **Simulation:** a model test in `test/sim/` for each service with state that two fibers can change. `bun test` runs one fiber order and can miss a race; `bun run sim` runs many. The test keeps a small model in `state`, and `check` compares the service with it.
  - Run `bun run sim` after each change to such a service: `bun check` does not run it.
  - A failure prints a command with a `--replay` token, which repeats the run. Start it with `bun` in front, and run it again after the correction.
  - Generate text with `g.ascii()` or `g.alphanumeric()`. `g.string()` can give the character U+2028, which stops tear 0.3.1.
