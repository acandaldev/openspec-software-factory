# Daily operation and maintenance

To keep the method from rotting over months, three mechanisms keep the repository clean with minimal manual effort:

- **Live memory, not archaeology.** `MEMORY.md` holds only current operational state (~60 lines, enforced by hard CI limits). `docs/index.md` regenerates automatically on `main` when closing or archiving changes.
- **Three deterministic scripts (0 tokens):**
  - `scripts/docs-sync.mjs`: entrypoint for `/estado`, the task plan (`--plan`), the exact next action (`--decide`/`--decide --task <id>`/`--decide --fix`) and integrity checks (`--check`); the logic lives in internal `docs-sync-*.mjs` modules. The `comandos.md` trace is optional (`docs.commandLog`): it is not created by default when missing; if it exists or is enabled, it is validated and updated.
  - `scripts/worktree-deps.mjs`: opens and closes block worktrees (and the quick lane `--fix <topic>`), checks `Dominios` collisions and links shared dependencies.
  - `scripts/check-secrets.mjs`: prevents credentials or private terms from entering git; in Git repos it uses `git ls-files` (or `--staged`), scans any text file (including `.env*`) and respects `.gitignore`.
- **Optional Git hooks and CI trailer gate.** `npm run hooks` installs `pre-commit` (staged secrets + `docs-sync --check`) and `commit-msg` (validates `Brief-*`/`Review-*` trailers in the final paragraph when the message uses them). They are not installed automatically; they are skipped in worktrees without `scripts/run-hook.mjs`, removed with `node scripts/install-hooks.mjs --remove` and skipped with `git commit --no-verify`. The POSIX shims delegate to Node (`scripts/run-hook.mjs`). In addition, the CI workflow runs `node scripts/run-hook.mjs check-range` on `feat/*` and `fix/*` PRs to validate trailers across the PR range (with `fetch-depth: 0`).
- **Continuous improvement with `/curar`.** When closing a change, it reads review rounds and findings and proposes concrete rules for `docs/harness.md`. **It never changes a rule without your explicit approval.**

`/estado` uses the main tree's engine so it does not depend on an outdated copy in a worktree.

<details class="deep-dive">
<summary>Show canonical status, freshness and external verifications</summary>

**Canonical status and external verifications.** `/estado` uses the canonical adapter: it runs the main tree's engine with `--canonical-status` and keeps your `cwd` and flags, while direct execution of `node scripts/docs-sync.mjs --estado` stays local to test a copy. When only a human or external verification is left, it shows `COMANDO: —` and the `MOTIVO` explains why; `(externa)` tasks are checked after deploying and `--decide` returns `external-pending` without proposing another `/coordinar`. A merge does not deploy on its own.

If the main tree's local main branch is behind `origin/<main branch>`, `/estado` does not evaluate stale data: it shows `COMANDO: —` and the `MOTIVO` with `local main behind…; run git pull --ff-only in the main tree`; `--json` adds `freshness: { state: "stale-main", behind, remote }` additively. Without `--fetch`, the check reflects the last fetch; there is no implicit fetch.

</details>

All CLI flags, `--decide` JSON schemas and internal mechanics live in the [Technical Reference on GitHub]({{repo}}/blob/main/docs/referencia-tecnica.md).
