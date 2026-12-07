# Daily operation and maintenance

To keep the method from rotting over months, three mechanisms keep the repository clean with minimal manual effort:

- **Live memory, not archaeology.** `MEMORY.md` holds only current operational state (~60 lines, enforced by hard CI limits). `docs/index.md` regenerates automatically on `main` when closing or archiving changes.
- **Three deterministic scripts (0 tokens):**
  - `scripts/docs-sync.mjs`: computes `/estado`, the task plan (`--plan`), the exact next action (`--decide`) and integrity checks (`--check`).
  - `scripts/worktree-deps.mjs`: opens and closes block worktrees, checks `Dominios` collisions and links shared dependencies.
  - `scripts/check-secrets.mjs`: prevents credentials or private terms from entering git.
- **Continuous improvement with `/curar`.** When closing a change, it reads review rounds and findings and proposes concrete rules for `docs/harness.md`. **It never changes a rule without your explicit approval.**

All CLI flags, `--decide` JSON schemas and internal mechanics live in the [Technical Reference on GitHub]({{repo}}/blob/main/docs/referencia-tecnica.md).
