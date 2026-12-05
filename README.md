# Katagami

Katagami (型紙) are Japanese paper stencils. A dyer cuts a pattern into the paper one time and then prints it on many lengths of cloth.

This repository is such a stencil for software. It is a template for a program that runs on [Bun](https://bun.com) and that you write with [Effect](https://effect.website). A project that you make from it has its types, its rules, its format and its tests from the first minute.

## Use

```sh
bun create leowajda/katagami my-program
cd my-program
bun check
```

`bun create` copies the template, gives the project the name of its folder, installs the packages and makes the first commit. `bun check` then runs each check: format, types, rules, dead code and tests.

| Command       | It does                                      |
| ------------- | -------------------------------------------- |
| `bun start`   | Runs the program                             |
| `bun check`   | Runs each check; this is the one gate        |
| `bun run fix` | Repairs what a tool can repair, then formats |
| `bun test`    | Runs only the tests                          |

## What it is

- **A template.** You make a project from it with one command. The project is yours and has no link back to this repository.
- **Configuration and a small skeleton.** You can read the whole template from its folder in a few minutes.
- **Strict from the first line.** AI agents write most of the code. A check that fails tells the agent what to correct, so the strict path is also the easy path.
- **Effect first.** The program models its data, its errors and its services with Effect. The checks protect that model.

## What it is not

- **Not a framework.** It has no library of its own. A project keeps one small piece of code from it: a helper for tests.
- **Not a generator.** No program writes the configuration files. A person maintains each file by hand, and each file is small.
- **Not a rule collection of its own.** Each check comes from a tool that other people maintain and test.
- **Not a set of documents.** The files explain themselves. This page gives the reasons.

## Principles

1. **One owner for each concern.** One tool does one job, and no check runs in two tools.
2. **The maker's set first.** The makers of a tool maintain sets of checks. The template switches those sets on and writes down only its exceptions.
3. **A reason next to each exception.** A line that switches a check off, or that sets an option, has its reason in the same file. `package.json` cannot hold a comment, so no option of a check is in that file.
4. **Effect first.** When a general rule and correct Effect code disagree, the rule goes.
5. **Native Bun.** Where Bun has the command, the template uses it.
6. **A gap is a gap.** When no maintained tool does a check, the template does not imitate that check. The gap goes on the list at the end of this page.

## The tools

| Concern          | Owner                                                         | Files                                                    |
| ---------------- | ------------------------------------------------------------- | -------------------------------------------------------- |
| Program          | Effect on the Bun runtime                                     | `src/`                                                   |
| Packages         | `bun install`                                                 | `package.json`, `bun.lock`, `[install]` in `bunfig.toml` |
| Format           | `bun fmt`                                                     | `[fmt]` in `bunfig.toml`                                 |
| Types            | `bun check`, the type check of TypeScript 7 in Bun            | `tsconfig.json`                                          |
| Rules            | Oxlint, with the rules of the Effect team from `@effect/tsgo` | `.oxlintrc.json`, `plugins` in `tsconfig.json`           |
| Dead code        | knip                                                          | `knip.jsonc`                                             |
| Tests            | `bun test`, with a small helper for effects                   | `test/`, `[test]` in `bunfig.toml`                       |
| Gate on GitHub   | GitHub Actions: `bun ci`, `bun audit`, `bun check`            | `.github/workflows/ci.yml`                               |
| Updates          | Dependabot                                                    | `.github/dependabot.yml`                                 |
| Guide for agents | `AGENTS.md`, the file that each agent reads                   | `AGENTS.md`                                              |

`bun check` is the one gate. It is a script in `package.json` with the name of Bun's own command, so a person, an agent and CI use one name. It runs these checks in sequence: format, types, rules, dead code and tests.

## The rules

`.oxlintrc.json` has the rules. This section gives the method behind that file. The numbers are for Oxlint 1.96.0 and `@effect/tsgo` 0.74.4.

### The method

1. **A family is in when the program has its subject.** Oxlint has fifteen families of rules, and `@effect/tsgo` adds one. Eight are in: Effect, TypeScript, JavaScript, modern JavaScript forms, modules, promises, the Node API, and Oxlint's own bug rules. The families for a UI, for other test runners and for JSDoc are out.
2. **Each category is on, for each family.** The makers of Oxlint put each rule into a category. The template switches on each category as a whole. It does not select rules one at a time.
3. **Each exception is one line with its reason.** A rule goes off only for one of the six reasons in the table below. A rule gets an option only with a reason on the line above it. The line is in the block of its family in `.oxlintrc.json`.
4. **Effect first.** Each rule of the Effect team is on, with three exceptions. Two rules check the public API of a library. The Effect team replaced one rule. When an Effect rule and a general rule report the same code, the Effect rule stays: its message names the Effect API to use. When a general rule reports correct Effect code, the general rule goes off.
5. **A run decides, not a description.** Before a rule goes off, run it on a small piece of code. The description of a rule does not always say what the rule reports.
6. **An upgrade makes the template stricter.** A new rule arrives with a new version of Oxlint or of `@effect/tsgo`. If it reports the code, the check fails, and a person decides: change the code, or write an exception with its reason.

### The categories

The eight families have 680 rules. Ten of them are in `nursery`, and that category stays off. The other 670 rules are in six categories.

| Category      | Its rules report                    | Rules on   |
| ------------- | ----------------------------------- | ---------- |
| `correctness` | Code that is wrong                  | 142 of 142 |
| `suspicious`  | Code that is probably wrong         | 75 of 75   |
| `perf`        | Code that is slow                   | 7 of 7     |
| `pedantic`    | Code that a strict reader questions | 100 of 109 |
| `style`       | A second form for the same thing    | 208 of 231 |
| `restriction` | A feature that the project bans     | 89 of 106  |

In total, 621 of 670 rules are on. The three bug categories have no exception.

The makers of Oxlint advise against `restriction` as a whole. Each of its rules bans a feature that is good in some projects. The template goes against this advice on purpose: its job is to ban, and each ban that does not fit has its exception.

### The families

| Family       | Subject                         | Rules on   | Off | Options |
| ------------ | ------------------------------- | ---------- | --- | ------- |
| `effecttsgo` | Effect                          | 152 of 155 | 3   | 0       |
| `typescript` | The TypeScript language         | 103 of 111 | 8   | 4       |
| `eslint`     | The JavaScript language         | 169 of 183 | 14  | 8       |
| `unicorn`    | Modern JavaScript forms         | 127 of 137 | 10  | 1       |
| `import`     | Modules                         | 24 of 31   | 7   | 0       |
| `promise`    | Promises                        | 12 of 15   | 3   | 0       |
| `node`       | The Node API                    | 10 of 11   | 1   | 0       |
| `oxc`        | Bugs that only Oxlint looks for | 24 of 27   | 3   | 0       |

### The reasons for an exception

49 rules are off. Each of them has one of six reasons, and the file gives the reason as a label.

| Label         | Reason                                                               | Rules off | Example                                                                        |
| ------------- | -------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------ |
| EFFECT RULE   | An Effect rule reports the same code and names the Effect API to use | 8         | `eslint/no-console` is off, and `effecttsgo/global-console` stays              |
| TWIN          | A different rule reports the same code                               | 11        | `eslint/no-throw-literal` is off, and `typescript/only-throw-error` stays      |
| OPPOSITE      | The rule asks for the opposite of a rule that is on                  | 8         | `eslint/no-ternary` is off, because `unicorn/prefer-ternary` is on             |
| CORRECT CODE  | The rule reports code that is correct in this project                | 17        | `unicorn/throw-new-error` reports each class that extends `Schema.TaggedError` |
| FORMATTER     | `bun fmt` owns the layout                                            | 2         | `unicorn/number-literal-case` asks for a form that `bun fmt` changes back      |
| OTHER PROJECT | The rule is for a different kind of project                          | 3         | `effecttsgo/api-stability-leak` checks the public API of a library             |

Thirteen rules are on with an option, under the label OPTION. Each option has its reason on the line above it. One example: `eslint/new-cap` permits a call with a capital letter, because `Schema.Struct(...)` is such a call.

A rule that conflicts with correct code never gets a weaker program as its answer. The rule goes off with its reason, or the code changes.

### What the Effect rules protect

The Effect team maintains 155 rules. This table sorts them by subject.

| Subject                   | Rules | They stop, for example                                                            |
| ------------------------- | ----- | --------------------------------------------------------------------------------- |
| Generators and run        | 16    | An effect that never runs; a `yield` with no `*`                                  |
| Type channels             | 9     | An error type or a requirement type that is wrong or hidden                       |
| Errors                    | 11    | An error with no tag; `try` and `catch` in Effect code                            |
| Services and layers       | 13    | A service key that is wrong; a layer that the program provides in the wrong place |
| Schema                    | 17    | A Schema class with no brand; a decode that can throw                             |
| Concurrency and resources | 7     | A loop of effects with no concurrency option; a timer made by hand                |
| Old or unstable API       | 7     | A name from Effect 3; an unstable API that is not on the list                     |
| Global JavaScript API     | 26    | `Date`, `fetch`, `console`, `process.env`, `JSON` and timers in the program       |
| Shorter forms             | 41    | A long pattern that one named function of Effect expresses                        |
| Pipe and imports          | 8     | A second import form; a `pipe` with one step                                      |

- **52 of the 152 rules that are on are off in the Effect team's own default.** They are on here, because an agent can follow a strict rule from the first line.
- **The options of the Effect rules are in `tsconfig.json`**, in the entry of `@effect/language-service`. There is one import form (`import { Effect } from "effect"`). A function that returns an effect is an `Effect.fn` with a span name. The key of a service and the tag of a class are the name of the class. Each unstable API that the program uses is on a list.
- **Seven Effect rules are on and silent in this template.** Five are for Effect 3, one is for vitest, and one is for the other import form.

## Decisions

Each decision has its reason, so that a later reader can judge it again.

### Program

- **The example is one service and one entry file.** It shows the smallest Effect program. The program has a service, its layer, and an entry that provides the layer and runs the program.
- **In the program, only `src/main.ts` runs an effect.** Each other file only describes effects, so a test can run them with different services.

### Packages

- **Each version is exact, and `bun.lock` is in the repository.** Two installs give the same packages. An update is a visible change that the checks can test.
- **The linker is "isolated".** A file can import only a package that `package.json` names. A package that arrives as the dependency of a different package is not visible.
- **Bun does not install at run time.** An import of a package that is absent is an error.
- **`packageManager` names the Bun version.** The version of the tool that does most of the work is on record with the versions of the packages.

### Format

- **The format is the one of the Effect code base:** 120 columns, no semicolons, no trailing commas. The examples of the Effect team and the code of the project look the same. Each other option is Bun's default.
- **The formatter sorts the imports.** An order that a tool writes is not a subject for a rule or for a review.
- **The formatter does not change a licence text.** It stays as its authors wrote it.

### Types

- **The file starts as the one that `bun init` writes.** Each group of options now has a sentence with its reason.
- **Three options are new.** `erasableSyntaxOnly` and `noUncheckedSideEffectImports` fit the way Bun runs a file. `exactOptionalPropertyTypes` is a strict option that `bun init` does not write.
- **One option changes.** `bun init` writes `noPropertyAccessFromIndexSignature` as off. Here it is on.
- **`jsx` and `allowJs` are gone.** The program has no UI and no JavaScript file.
- **The types of Bun stay on, also in `src`.** The types of Effect name platform types such as `AbortSignal` and `ReadableStream`. Without `@types/bun`, each of them becomes `any` and the compiler gives no error. A file with fewer types gets a weaker check, not a stricter one. The Effect rules keep `console`, `fetch` and `process` out of the program.
- **The compiler does not report a name that nothing uses.** The linter owns that check.

### Rules: the tools

- **Oxlint is the one linter.** It has the rules of ESLint, typescript-eslint and the large plugins in one fast program, and its makers put each rule in a category.
- **The rules read types.** `oxlint-tsgolint` gives Oxlint the type information of TypeScript 7. A rule can then see an effect that never runs or a promise that nobody awaits.
- **The Effect team's rules run in Oxlint.** `@effect/tsgo` adds the family `effecttsgo` to Oxlint. The `prepare` script applies it after each install, as the guide of `@effect/tsgo` says.
- **One tool reports a problem.** The type check of Bun does not run the Effect rules, and the option `diagnostics: false` switches them off in the editor.
- **There are no warnings.** A rule is on or off. A report stops `bun check`.
- **The code has no comments.** The code is the source of truth, so a name must say what a comment would say. Oxlint has no rule with that purpose. `eslint/no-warning-comments` with the empty term reports each comment. The configuration files keep their comments: there a comment gives the reason for an option.
- **`bun run fix` repairs what a tool can repair.** It applies the safe fixes of Oxlint and then formats. It does not fail when a report stays: `bun check` is the judge.

### Dead code

- **knip reports a file, an export or a package that nothing uses.** Agents add code fast. A tool must find what stays behind.
- **knip runs with its defaults.** It finds the entry file from the `start` script and finds the tests itself.
- **The three options of knip are in `knip.jsonc`, each with its reason.** `package.json` cannot hold a comment, and a new project does not get this page. A file with comments keeps the reasons in the project.

### Tests

- **The test runner is `bun test`.** The template has no second runner and no test package.
- **`test/lib/effect.ts` is the one helper.** A test of Bun cannot run an effect, so the helper does it.
- **`it.effect` gives the test a test clock and a test console.** A test moves the time by hand and reads what the program printed. `it.live` uses the real clock and the real console. The two names have the meaning that they have in `@effect/vitest`.
- **`tester(layer)` makes an `it` with the services of a layer.** Each test builds the layer again, so one test cannot change the state of the next test. The `layer` function of `@effect/vitest` is different: it builds the services one time for a group of tests.
- **A test that Bun stops at its time limit releases what it holds.** The helper interrupts the effect and waits for its finalizers. The report then shows only the time limit: a failure of a finalizer is not in it.
- **The helper has its own tests.** `test/lib/effect.test.ts` tests the clock, the release of a resource and the new copy of the services. The time limit has no test there: the helper has no form for a test that must fail.
- **The order of the tests is random.** A test that needs an earlier test fails soon.
- **Each line and each function of a file that a test loads must run in a test.** The count includes the helper. A program that agents write needs a test for each path.

### Template

- **The repository is the template.** There is no build step and no generator between this repository and a new project.
- **`bun create` is the one way in.** It reads the default branch of the repository on GitHub.
- **Some files stay in the template.** A new project does not get `README.md`, `.gitattributes`, `.github/workflows/template.yml` and `CLAUDE.md`. They describe the template, and `.gitattributes` keeps them out of the copy from GitHub. A copy from a local folder gets each file that is not a link.
- **A new project gets `LICENSE.md`.** It has the licence of the template: the GNU Affero General Public License, version 3.
- **The `bun-create` block names the first command, `bun check`.** Bun removes the block from the new project.
- **No name in a file depends on the project.** The key of a service is the name of its class, so a project with a new name passes from the first minute.

### GitHub

- **CI runs the same gate as a person: `bun check`.** Before it, `bun ci` installs exactly what `bun.lock` says, and `bun audit` fails on a known vulnerability.
- **`bun audit` is not a part of `bun check`.** Its result changes when the code does not change, so it runs where the network is: in CI.
- **CI runs on each pull request and on a push to `main` or `master`.** These are the two usual names of a default branch. A project with a different name changes this line.
- **A new project gets the CI file and the Dependabot file.** The rules get stricter with each update, so each project needs the updates and the gate.
- **Each action has the hash of its commit.** A tag can move to different code. A hash cannot.
- **A job has only the permission to read the code.**
- **Dependabot waits seven days before it proposes a version.** People usually find a bad release in that time.
- **The tools of the type check and the lint move in one update.** `@effect/tsgo` supports exact versions of TypeScript, Oxlint and `oxlint-tsgolint`.
- **`template.yml` is for the template only.** It makes a project with `bun create` and runs `bun check` in it.

### Guide for agents

- **`AGENTS.md` replaces the guide that `bun init` writes.** That guide tells an agent to call the Bun API directly, for example `Bun.serve` and `Bun.file`. In this template the platform comes through Effect.
- **The guide is short, because the rules are the guide.** A report says what to change. The guide gives the map of the files, the sequence of work and the forms that the rules expect.
- **The guide points to the guide inside the `effect` package.** That text has the version of the installed Effect.
- **The guide tells an agent not to switch a rule off.** A comment can switch off the rule against comments, and then no rule reports it. Thus the guide says it.
- **`CLAUDE.md` is a link to `AGENTS.md`, and it stays in the template.** `bun create` does not copy a link. A new project has `AGENTS.md`, and Claude Code reads that file when a project has no `CLAUDE.md`.

## Gaps

The template does not do these checks. Where no maintained tool has the check today, the template does not imitate it.

- **A ban on a form of syntax.** This Oxlint has no rule that bans a `class` outside Effect, a `throw` or a loop.
- **A ban on each disable comment.** The rule against comments reports a comment that switches off a different rule. A comment that switches off the rule against comments gets no report.
- **A test that returns an effect and does not run it.** The rule for this problem knows only vitest.
- **A file that no test loads.** The coverage of Bun counts only the files that a test loads. A file with no test is not in the count.
- **Folder zones.** `eslint/no-restricted-imports` can ban an import path for a group of files. The zones are different in each program, so the template sets none.

## Licence

[GNU Affero General Public License, version 3](LICENSE.md).
