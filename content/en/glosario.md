<a id="glossary-content"></a>

# Quick glossary

| Term | Meaning |
|---|---|
| **Change** | A feature or improvement living in `openspec/changes/<change>/`. |
| **Block** | Group of 2–6 tasks that leaves `main` green and ships in a single PR (`feat/<change>-<block>`). |
| **Lane** | The isolated worktree (`paralelo/<change>-<block>`) where a block runs without touching `main`. |
| **`Dominios`** | Areas declared on each block (`> Dominios: api, auth`) to detect overlapping lanes early. |
| **Gate** | Automatic check or mandatory review that blocks progress if it fails. |
| **Trailers** | Structured metadata at the end of commit messages (`Brief-*`, `Review-*`) providing traceability without an external dashboard. |
| **`automation`** | Section in `harness.config.json` with the 5 switches deciding when the agent asks or proceeds alone. |
| **`mergeado` / `bloqueado`** | `/estado` states: the first means the lane is already merged into `main` and ready to close; the second means a safety limit was hit (red CI, 2 rounds with the same cause or 3 total rounds). |
