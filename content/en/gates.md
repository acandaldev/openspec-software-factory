# Gates and quality

Changes do not advance on trust — they advance through automatic, verifiable gates:

| Gate | When it runs | What it guarantees |
|---|---|---|
| **Artifact review** (`/openspec-review`) | Before opening the first lane | Every spec requirement has a scenario and task; `worktree-deps open` blocks unless `APROBADO`, with no "Ahora" findings pending and no corrections awaiting re-review. |
| **Local task gates** | Before every `implementer` commit | Build, filtered tests, formatting and agreed test layer (`test: unit\|integration\|e2e\|none`). |
| **Independent review** (`reviewer`) | Per task for `[HARD]`, per block for NORMAL/`[FAST]` | Real scenario coverage, mutation checks on critical logic and git traceability trailers. |
| **PR CI** | On pushing the block branch | Full test suite, `docs-sync --check`, `check-secrets` and repo formatting rules. |
| **External verification** | After deploying to pre, at full lane close | `(externa)` tasks (with `test: none` and an owner) are not executed by the `implementer`: `docs-sync` excludes them from `siguientes`, `--decide` returns `external-pending` and `--estado` does not propose `/coordinar` or `/opsx-archive` until they are `[x]`. |
| **Pre-production deploy** | Once at full lane close | `main` receives merges without deploying; pre-prod is validated once when the change finishes. |

The trace is also a gate: a task's `Resultado` records the literal output of what ran; pre-existing debt is noted as such rather than omitted.

### Artifact findings

`/openspec-review` records its findings in `## Hallazgos` with a disposition: "Ahora", "Bloque N", "Después" or "Fuera". The artifact gate only opens with an approved review, no open "Ahora" findings and no corrections awaiting re-review; "Bloque N", "Después" and "Fuera" findings do not block it.

<details class="deep-dive">
<summary>Show artifact gate combinations and details</summary>

- With `APROBADO` but an uncorrected "Ahora" finding, `/estado` answers `COMANDO: —`, names the finding and explains that corrections are missing; `--decide` proposes neither opening a lane, implementing nor archiving.
- Once corrections are in place and awaiting re-review, `/estado` recommends `/openspec-review` and `--decide` still holds. Exception: when the round counter (third round, or two repeated causes outside `artefactos`) already demands a human decision, both human output and decider show `COMANDO: —` with that reason.
- When the re-review approves and records closure, the change gets its next valid action back.
- Without approval or with `CAMBIOS NECESARIOS` and no "Ahora" pending, the existing review gate stands: nothing is implemented or archived.
- "Bloque N", "Después" or "Fuera" findings — and implementation findings — do not block the artifact gate; every other gate still applies.
- When an uncorrected "Ahora" coincides with a missing or `CAMBIOS NECESARIOS` review, correction wins: `/estado` shows `COMANDO: —` with the identifiers and `--decide` stops without proposing a review before correcting.

</details>

Detailed audit rules (omission mutations, async delivery checks and required trailers) live in the [Technical Reference]({{repo}}/blob/main/docs/referencia-tecnica.md#reglas-finas-de-auditoria-openspec-reviewer-y-reviewer).
