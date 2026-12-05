# Katagami

Katagami (型紙) are Japanese paper stencils. A dyer cuts a pattern into the paper one time and then prints it on many lengths of cloth.

This repository is such a stencil for software. It is a template for a program that runs on [Bun](https://bun.com) and that you write with [Effect](https://effect.website). A project that you make from it has its types, its rules, its format and its tests from the first minute.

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

| Concern  | Owner                                                         | Files                                                    |
| -------- | ------------------------------------------------------------- | -------------------------------------------------------- |
| Program  | Effect on the Bun runtime                                     | `src/`                                                   |
| Packages | `bun install`                                                 | `package.json`, `bun.lock`, `[install]` in `bunfig.toml` |
| Format   | `bun fmt`                                                     | `[fmt]` in `bunfig.toml`                                 |
| Types    | `bun check`, the type check of TypeScript 7 in Bun            | `tsconfig.json`                                          |
| Rules    | Oxlint, with the rules of the Effect team from `@effect/tsgo` | `.oxlintrc.json`, `plugins` in `tsconfig.json`           |

`bun check` is the one gate. It is a script in `package.json` with the name of Bun's own command, so a person and an agent use one name. It runs these checks in sequence: format, types and rules.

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
- **The types of Bun stay on, also in `src`.** The types of Effect name platform types such as `AbortSignal` and `ReadableStream`. Without `@types/bun`, each of them becomes `any` and the compiler gives no error. A file with fewer types gets a weaker check, not a stricter one.
- **The compiler does not report a name that nothing uses.** The linter owns that check.

### Rules: the tools

- **Oxlint is the one linter.** It has the rules of ESLint, typescript-eslint and the large plugins in one fast program, and its makers put each rule in a category.
- **The rules read types.** `oxlint-tsgolint` gives Oxlint the type information of TypeScript 7. A rule can then see an effect that never runs or a promise that nobody awaits.
- **The Effect team's rules run in Oxlint.** `@effect/tsgo` adds the family `effecttsgo` to Oxlint. The `prepare` script applies it after each install, as the guide of `@effect/tsgo` says.
- **One tool reports a problem.** The type check of Bun does not run the Effect rules, and the option `diagnostics: false` switches them off in the editor.
- **There are no warnings.** A rule is on or off. A report stops `bun check`.
- **`bun run fix` repairs what a tool can repair.** It applies the safe fixes of Oxlint and then formats. It does not fail when a report stays: `bun check` is the judge.

## Licence

[GNU Affero General Public License, version 3](LICENSE.md).
