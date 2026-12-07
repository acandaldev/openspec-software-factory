# Few scripts, each with an owner

<details class="deep-dive">
<summary>See the scripts</summary>


The temptation is to automate with scripts. The method does the opposite: it writes rules as text and keeps scripts only for what text cannot guarantee.

## The rule

> A new script is justified only if it **removes a human decision** or **prevents a document from lying**. If it only reorganizes, it does not go in. And every script needs a CI consumer; otherwise it is a personal tool.

## The ones that hold the method

<a id="docs-sync"></a>

### `docs-sync.mjs`

Keeps three things in sync:

- The documentation **index**, from frontmatter.
- The **progress figures** in memory, by counting tasks.
- The **archive of long traces**, moved out of `tasks.md` into a history file.

It has eight modes:

```bash
node scripts/docs-sync.mjs                 # fix
node scripts/docs-sync.mjs --check         # validate; fail if anything is off
node scripts/docs-sync.mjs --plan <change> # print the plan as JSON
node scripts/docs-sync.mjs --estado        # table, COMANDO/MOTIVO and SECUENCIA (--self/--all/--lane/--json/--fetch)
node scripts/docs-sync.mjs --siguiente     # only SIGUIENTE and MOTIVO (--self/--all/--lane/--fetch)
node scripts/docs-sync.mjs --decide        # JSON decision for the coordinator (action, batch, model and prompt)
node scripts/docs-sync.mjs --registra <change> --comando "<command>" \
  --estado-registro <pendiente|ejecutado|bloqueado|omitido> --origen <usuario|propuesto> \
  [--autor "<name>"]
node scripts/docs-sync.mjs --cierre [<change>] --comando "<command>" \
  [--estado-registro <ejecutado|bloqueado|omitido>] [--autor "<name>"] [--nota "<text>"]
```

`--estado` and `--siguiente` read the real trace: the `artefactos` row and `[HARD]` task reviews in `## Revisiones`, the tasks (from the active worktree or from `origin/<branch>` when the lane is remote-only, marking `esperando` with `COMANDO: —` unless the block is already complete for `mergear`), the block lane (local or on `origin` from the last `fetch`; `--fetch` refreshes `origin`) and the PR/CI (with REST `gh run list` fallback). By default, when run inside a lane worktree, they scope to that lane and list the rest under `OTROS CARRILES` without proposing commands or querying their CI (flags `--self` strict, `--all` global, `--lane <change> [block]` and `--json`; `--cierre` applies the same lane isolation and excludes `comandos.md` from dirty-tree checks). Inside review copies, detached `HEAD` or `fix/<topic>` urgency branches they return `COMANDO: —`. They also block automatically if `## Revisiones` records 2 consecutive rounds with the same `Review-Causa` (or 3 rounds) on the same scope, and `--estado --json` exposes the active `automation` block. The `## Hallazgos` table is the review's audit trail and is not part of the sequence. `--estado --historial` adds archived changes with `ESTADO = archivado`; without the flag, an `ARCHIVADOS: N` line reminds you how many exist. If the artifact review is not approved, they recommend `/openspec-review`; if a completed `[HARD]` task in the active or unmerged block still has no `APROBADO` row in `## Revisiones`, they recommend `/revisar <change> <id>`; once cleared, they recommend `/coordinar <change> <block>` directly (or `/coordinar <change> <task>` if the next task is `[HARD]`), noting in `MOTIVO` whether it will open the lane or retire the previous merged one. If the previous block's lane or the current block's lane (when the change is complete) is clean but not yet merged into `main`, it sets `ESTADO = mergear`, marks `[siguiente] mergear bloque N (#PR)` in `SECUENCIA` and leaves `SIGUIENTE: —` with `MOTIVO: mergea el bloque N`; `/opsx-archive` only appears once the lane is in `main`. They do not execute the recommendation.

`--registra` keeps the change's command trace in `openspec/changes/<change>/comandos.md`: one row per command with date, state, origin, author and note. The author comes from `git config user.name` unless `--autor` is passed. `/opsx-propose` creates the file, the `--siguiente` recommendation is recorded as `pendiente` and the command that runs it updates it; a new proposal marks the previous pending row as `omitido`. It is audit only: `--estado` does not read it and `--check` just requires it to exist and be valid. `docs/index.md` and `MEMORY.md` are shared: `docs-sync` only writes them on the main branch and runs automatically at change closure/archive (`/curar` and `/opsx-archive`); in lanes and on `--check` their drift is a soft warning and never breaks CI.

#### Contract vs script, and who invokes it

Rules that require semantic judgment —splitting tasks that touch more than three files, tagging `[HARD]` or `[FAST]`, judging whether a scenario and its `(test: ...)` layer truly cover a requirement— live in `AGENTS.md`, which `/opsx-propose` inherits during planning and `openspec-reviewer` audits before a branch is opened. Everything verifiable without ambiguity —acyclic `dep:` dependencies, `(test: unit|integration|e2e|none)` vocabulary, `APROBADO` in `## Revisiones`, lane existence, size and line-length limits on `AGENTS.md` and `MEMORY.md`, and the integrity of `docs/index.md` and `comandos.md`— is enforced by `docs-sync.mjs` through deterministic code, spending zero tokens and never relying on model memory.

`docs-sync.mjs` does not run in the background; three fixed points invoke it:

1. **Harness commands**: on entry (`/coordinar` queries `--plan`) and on close (`--cierre`, which runs `--registra` + `--siguiente` + `pendiente` proposal in one call).
2. **The user**: via `/estado` (`--estado`).
3. **CI**: on every push and PR (`--check`), blocking on invalid frontmatter, expired `stale_after`, invalid `comandos.md` traces, mutation markers, or the hard character/line-length limits on `AGENTS.md` and `MEMORY.md` (`docs/index.md`, `MEMORY.md` drift and line-count limits only emit warnings; shared indexes sync automatically at change closure/archive).

### `check-secrets.mjs`

Walks the text files and fails if it finds a credential, a user path or a term from the forbidden list. It is the gate that prevents the template from carrying data from the project it came from.

It lives in the site and in the template. A secrets gate that does not run in CI protects nothing: wire it into the documentation workflow.

```bash
node scripts/check-secrets.mjs   # fails with the finding and its line
```

The public list (`data/forbidden.json`) only holds examples. The terms for the concrete project are read from `~/.config/openspec-software-factory/forbidden.json` (or `OPENSPEC_FORBIDDEN_FILE`), outside the repository: the gate does not publish the data it watches for.

<a id="worktree-deps"></a>

### `worktree-deps.mjs`

It manages the lane lifecycle and the shared directories. `open` checks for a clean root, fast-forwards `docs.mainBranch` with `--ff-only` (and automatically pushes `main` when local commits only touch `openspec/changes/<change>/`), verifies approved artifacts, checks `> Dominios:` against other unmerged lanes (local or on `origin`) according to `automation.domainCollision`, and automatically retires previous merged and clean lanes; then it creates the worktree, links `worktree.sharedDirs` in strict mode, indexes CodeGraph when installed and rolls back if anything fails. When retiring a merged lane, a locked folder that only contains `.codegraph` does not abort the closure: it warns and retries on the next `open`/`close`. `close <change> [block]` requires a merged lane without squash, a clean tree and zero junctions before removing the worktree, deleting the local branch and updating the main branch (without `<block>`, it retires all merged lanes of the change idempotently). `link` and `unlink` link by lockfile SHA-256 and clean `.codegraph/`; `--strict` turns a `SKIP` into a failure. Its test suite runs in CI.

```bash
node scripts/worktree-deps.mjs open <change> <block>
node scripts/worktree-deps.mjs close <change> [block]
node scripts/worktree-deps.mjs link paralelo/<change>-<block>
node scripts/worktree-deps.mjs unlink paralelo/<change>-<block>
```

### `--plan`

Turns tasks and blocks into something a machine and `openspec-reviewer` can query:

```json
{
  "bloques": [
    { "numero": 2, "entrega": "edit and archive notes", "dominios": ["notes-api", "ui"], "totalTareas": 5, "tareasRevisionBloque": 4, "dependeDeBloques": [1] }
  ],
  "siguientes": [{ "id": "1.2", "bloque": 1, "nivel": "NORMAL" }],
  "avisos": []
}
```

It fails on cycles, empty or duplicate blocks and **inverted dependencies** pointing forward to a later block, and emits `avisos` when `> Entrega: … · Dominios: …` is missing or a block exceeds the load threshold (>8 tasks or >6 `NORMAL`/`[FAST]`). It answers "what is next and are blocks cleanly sliced?" without interpreting prose.

## The ones that do not belong in the template

Personal diagnostic tools —measuring time, listing slow tests— have no CI consumer. They stay out: a script nobody runs rots.

## Workflows

Workflows are not scripts: they are the CI skeleton. Each project defines its own; the table of patterns and triggers lives in [Gates → CI](metodo.html#ci).


</details>