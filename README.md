# Effect program

An [Effect](https://effect.website) program for [Bun](https://bun.com), made from the [Katagami](https://github.com/leowajda/katagami) template.

| Command       | What it does                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `bun start`   | Runs `src/main.ts`                                                                               |
| `bun check`   | Checks the format, the types, the rules, the dead code and the architecture, then runs the tests |
| `bun run sim` | Runs the model tests in many fiber orders to find a race                                         |
| `bun run fix` | Applies the fixes and the suggestions of Oxlint, then formats                                    |

`AGENTS.md` describes the structure and the rules of the code. `.oxlintrc.json` gives the reason for each rule exception.
