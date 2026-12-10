# Gates and quality

Changes do not advance on trust — they advance through automatic, verifiable gates:

| Gate | When it runs | What it guarantees |
|---|---|---|
| **Artifact review** (`/openspec-review`) | Before opening the first lane | Every spec requirement has a scenario and task; `worktree-deps open` blocks unless `APROBADO`. |
| **Local task gates** | Before every `implementer` commit | Build, filtered tests, formatting and agreed test layer (`test: unit\|integration\|e2e\|none`). |
| **Independent review** (`reviewer`) | Per task for `[HARD]`, per block for NORMAL/`[FAST]` | Real scenario coverage, mutation checks on critical logic and git traceability trailers. |
| **PR CI** | On pushing the block branch | Full test suite, `docs-sync --check`, `check-secrets` and repo formatting rules. |
| **External verification** | After deploying to pre, at full lane close | `(externa)` tasks (with `test: none` and an owner) are not executed by the `implementer`: `docs-sync` excludes them from `siguientes`, `--decide` returns `external-pending` and `--estado` does not propose `/coordinar` or `/opsx-archive` until they are `[x]`. |
| **Pre-production deploy** | Once at full lane close | `main` receives merges without deploying; pre-prod is validated once when the change finishes. |

The trace is also a gate: a task's `Resultado` records the literal output of what ran; pre-existing debt is noted as such rather than omitted.

Detailed audit rules (omission mutations, async delivery checks and required trailers) live in the [Technical Reference]({{repo}}/blob/main/docs/referencia-tecnica.md#reglas-finas-de-auditoria-openspec-reviewer-y-reviewer).
