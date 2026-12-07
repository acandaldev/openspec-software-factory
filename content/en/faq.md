# Frequently asked questions

If you do not know which command is next, run `/estado`: it runs `docs-sync --estado` and returns a fixed table per change, the change's command sequence and the next command. Each change's history lives in `openspec/changes/<change>/comandos.md`: what was proposed, executed, blocked or skipped.

## Which command should I use?

<details class="deep-dive" open>
<summary>See the command and scope table</summary>


| If you want to… | Command | Who runs it |
|---|---|---|
| Create the change and its artifacts | `/opsx-propose` | main session |
| Know what is next | `/estado` | main session |
| Review the contract before coding (and if the artifacts change) | `/openspec-review` | `openspec-reviewer` |
| Implement a single task (no batch; then `/revisar`) | `/coordinar <change> <task>` | main session → `implementer` |
| Review code and tests | `/revisar` | `reviewer` |
| Chain a block's tasks and batches (and manage its lane) | `/coordinar <change> <block>` | main session |
| Improve the harness from the change trace | `/curar` | main session |
| Close the change | `/curar` → `/opsx-sync` → `/opsx-archive` | main session |

`/opsx-verify` is optional and advisory; it is not part of the standard sequence.

The commands do not compete: each has a different scope.

| Scope | Commands | What they decide |
|---|---|---|
| Change | `/opsx-propose`, `/openspec-review` | what gets built and whether the contract is coherent |
| Block | `/coordinar <change> <block>` | in what order the ready tasks run and automatic worktree management |
| Task | `/coordinar <change> <task>` | how a task is implemented |
| Gate | `/revisar` | whether the evidence holds; it is not optional |
| Closure | `/curar`, `/opsx-sync`, `/opsx-archive` | which rule changes and when to archive; `/opsx-verify` is optional |


</details>

## `/estado`: the deterministic observer

`/estado` runs `node scripts/docs-sync.mjs --estado` and shows its output **verbatim** (inside a worktree it automatically scopes to the current lane and lists others under `OTROS CARRILES`; supports `--self`, `--all`, `--lane <change> [block]`, `--json`, `--fetch` and `--historial`). It does not interpret the state or execute the recommendation.

<svg class="diagram" viewBox="0 0 760 240" role="img" aria-label="States of /estado: listo, mergear, completo and archivado; stops bloqueado, esperando and aparcado">
  <defs>
    <marker id="state-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6ee7a8"/>
    </marker>
  </defs>

  <g>
    <rect x="20" y="40" width="150" height="62" rx="12" fill="#0d1319" stroke="#6ee7a8"/>
    <text x="95" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">listo</text>
    <text x="95" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">task or lane</text>
  </g>
  <g>
    <rect x="230" y="40" width="150" height="62" rx="12" fill="#0d1319" stroke="#6ee7a8"/>
    <text x="305" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">mergear</text>
    <text x="305" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">PR not merged</text>
  </g>
  <g>
    <rect x="440" y="40" width="150" height="62" rx="12" fill="#0d1319" stroke="#6ee7a8"/>
    <text x="515" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">completo</text>
    <text x="515" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">all merged</text>
  </g>
  <g>
    <rect x="650" y="40" width="90" height="62" rx="12" fill="#0d1319" stroke="#22303a"/>
    <text x="695" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="14" font-weight="600">archivado</text>
    <text x="695" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">history</text>
  </g>

  <line pathLength="1" x1="170" y1="71" x2="230" y2="71" stroke="#6ee7a8" stroke-width="2" marker-end="url(#state-arrow)"/>
  <line pathLength="1" x1="380" y1="71" x2="440" y2="71" stroke="#6ee7a8" stroke-width="2" marker-end="url(#state-arrow)"/>
  <line pathLength="1" x1="590" y1="71" x2="650" y2="71" stroke="#6ee7a8" stroke-width="2" marker-end="url(#state-arrow)"/>

  <path d="M95 102v38" stroke="#f0b429" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="110" y="126" fill="#f0b429" font-family="system-ui" font-size="10">if it cannot move</text>

  <rect x="20" y="150" width="720" height="72" rx="14" fill="#10161c" stroke="#22303a" stroke-dasharray="4 4"/>
  <text x="36" y="172" fill="#93a4b3" font-family="system-ui" font-size="10" letter-spacing="0.08em">STOPS</text>

  <g>
    <rect x="36" y="182" width="220" height="28" rx="8" fill="#0d1319" stroke="#f87171"/>
    <text x="48" y="200" fill="#f87171" font-family="system-ui" font-size="12" font-weight="600">bloqueado</text>
    <text x="120" y="200" fill="#93a4b3" font-family="system-ui" font-size="11">red CI or dirty tree</text>
  </g>
  <g>
    <rect x="270" y="182" width="220" height="28" rx="8" fill="#0d1319" stroke="#f0b429"/>
    <text x="282" y="200" fill="#f0b429" font-family="system-ui" font-size="12" font-weight="600">esperando</text>
    <text x="362" y="200" fill="#93a4b3" font-family="system-ui" font-size="11">CI running</text>
  </g>
  <g>
    <rect x="504" y="182" width="220" height="28" rx="8" fill="#0d1319" stroke="#22303a"/>
    <text x="516" y="200" fill="#93a4b3" font-family="system-ui" font-size="12" font-weight="600">aparcado</text>
    <text x="586" y="200" fill="#93a4b3" font-family="system-ui" font-size="11">no task ready</text>
  </g>
</svg>

<details class="deep-dive">
<summary>See table, sequence and states</summary>

| CAMBIO         | TAREAS | BLOQUE | CARRIL                | PR  | CI | ESTADO  | MOTIVO              |
|----------------|--------|--------|-----------------------|-----|----|---------|---------------------|
| `acme-billing` | 4/7    | 2      | `feat/acme-billing-2` | —   | —  | listo   | —                   |
| `acme-notes`   | 6/6    | 1      | `feat/acme-notes-1`   | #42 | ✓  | mergear | mergea el bloque 1  |

```text
COMANDO: —
MOTIVO: mergea el bloque 1

SECUENCIA acme-notes · 6/6
[hecho]     /openspec-review acme-notes
[hecho]     /coordinar acme-notes 1
[siguiente] mergear bloque 1 (#42)
[pendiente] /opsx-archive acme-notes
```

`SECUENCIA` is drawn per plan block —artifact review, implementation and `mergear bloque N` of each block, plus archive—. A block's implementation is `[hecho]` when all its tasks are done; `mergear bloque N`, when the merge has reached `main`; artifact review, when the `artefactos` row is `APROBADO`. `[siguiente]` highlights the recommended `COMANDO` or `mergear bloque N` when `ESTADO = mergear`.

`COMANDO: —` with `[siguiente] mergear bloque N` is intentional: the next step is not a harness command, it is a human action. Git commands, lane plumbing, gates and the PR are run by the coordinator and do not appear.

`ESTADO` has six values for active changes:

<a id="state-table"></a>

| State | What it means | What you do |
|---|---|---|
| `listo` | a task is ready or a lane is open | follow the recommendation |
| `mergear` | block finished and clean, PR not merged | merge the PR |
| `bloqueado` | red CI or dirty tree | fix the failure |
| `esperando` | CI running | wait |
| `aparcado` | no task ready | check dependencies or split |
| `completo` | everything done and merged | archive |

`--historial` adds archived changes with `ESTADO = archivado` and an `ARCHIVADOS: N` line; if curation is pending, it shows `CURACIÓN: …`. PR and CI are read with `gh`; without `gh`, those columns show `?` or `—`. The detail of the sequence, the worktree read and the REST fallback is in [How it runs](operacion.html#docs-sync).

</details>

## What about the block worktree?

<details class="deep-dive">
<summary>See how the lane is opened and retired</summary>


`/coordinar` manages the lane automatically: `worktree-deps.mjs open` fast-forwards `main` with `--ff-only`, retires previous merged and clean lanes, verifies a clean root and approved artifacts, links dependencies and moves the session. `/curar` and archiving retire the final merged lane with `close <change>`. If the previous block's lane exists and is **not** merged into `main`, the state leaves `COMANDO: —` with `MOTIVO: mergea el bloque N`: first merge the previous PR and the next lane comes from updated `main`.

`node scripts/worktree-deps.mjs open|close` remains available for manual maintenance. The detail of `worktree-deps` is in [How it runs](operacion.html#worktree-deps).


</details>

## Is `/coordinar` always first?

<details class="deep-dive">
<summary>See the answer</summary>


No. It is first **for a block that has already been planned**. Before it come `/opsx-propose` and `/openspec-review`.

`/coordinar` is not the coordinator of the whole project: it runs the ready tasks of a block, in plan order, and stops at the checkpoints: a freshly reviewed `[HARD]` task, the third round of `CAMBIOS NECESARIOS`, a permission, a collision, a red CI or the end of the block.


</details>

## Does `/coordinar` decide whether to implement, review or curate?

<details class="deep-dive">
<summary>See what each one decides</summary>


No. That decision is not its own:

- **Implement** is decided by the plan: the task is pending and its dependencies are done.
- **Review** is decided by the level: `[HARD]` per task; NORMAL and `[FAST]` per block. It is not optional.
- **Curate** belongs to change closure, not the task loop or each block, and it proposes without changing rules.

If a coordinator could decide whether to review, it could skip the gate. That is why `/estado` recommends and `/coordinar` executes, but neither replaces the plan or the level.


</details>

## Can several people work at the same time?

<details class="deep-dive">
<summary>See the multi-user limits</summary>


Yes, with clear limits: 2–4 people, independent changes and one owner per block.

- Blocks of the same change are serial: the next one starts from `main` with the previous one merged.
- There are no claims or merge queue. The remote branch and the open PR are the only shared signal; if two clones open the same block, the second one finds out when pushing.
- `Dominios` is checked when opening a lane: `worktree-deps open` compares `> Dominios:` against other open unmerged lanes (local or on `origin`) and stops or warns according to `automation.domainCollision` in `harness.config.json`.
- `docs/index.md` and `MEMORY.md` are only written on `main`, automatically at change closure/archive (`/curar` and `/opsx-archive`); in lanes and on `--check` their drift is a soft warning and never breaks CI.
- `comandos.md` records the author of each command and `/estado` also reads `origin` branches from the last `fetch` (pass `--fetch` to refresh `origin`); if a lane exists only on `origin`, it reads its remote `tasks.md` and marks `esperando` (`COMANDO: —`) so it is not stepped on; an unpushed lane remains invisible.


</details>

## The usual confusions

<details class="deep-dive">
<summary>See the differences</summary>


### `/coordinar` with a task vs with a block

`/coordinar <change> <task>` runs one task and stops. `/coordinar <change> <block>` chains the ready tasks of the block and stops at the checkpoints. For a `[HARD]` task, the usual path is `/coordinar <change> <task>` and `/revisar`; the block can start with it, but it will stop after its review.

### `/revisar` vs `/openspec-review`

`/revisar` looks at code and tests after implementation. `/openspec-review` looks at proposal, specs, design and tasks before coding; it only repeats if the artifacts change. One checks the evidence; the other checks the contract.

### `/curar` vs `/revisar`

`/curar` does not review code: it reads the trace and proposes 0–3 rows for `docs/harness.md`. It does not change a rule without approval. `/revisar` issues a verdict on the implemented scope.


</details>

## Where do a review's `WARNING`s go?

<details class="deep-dive">
<summary>See where they go</summary>


Into `tasks.md`, not into the conversation. `openspec-reviewer` closes with a findings table and the counters (`0 C · 7 W · 6 S`); the coordinator copies it to `## Hallazgos` with a disposition per row, taken from § Triage: `corregido`, `Ahora`, `Bloque N`, `Después` or `Fuera`. `APROBADO` requires no `CRITICAL` and no row left without a disposition: an `Ahora` is fixed before opening the lane, a `Bloque` becomes a task criterion, and `/curar` checks on archive that none is still open. The user is asked once per round, as a batch, only when the finding changes scope, touches the contract, the priority is unclear or the fix forces rework of already written work.


</details>

## What if `/revisar` returns `CAMBIOS NECESARIOS`?

<details class="deep-dive">
<summary>See the procedure</summary>


The task is reopened, fixed with the same `implementer` and the delta is reviewed. The brief is not softened and the cap is three rounds; if the third is still red, it stops and the user decides.


</details>

## Where does the evidence live?

<details class="deep-dive">
<summary>See where it is recorded</summary>


In the **scenario → evidence** matrix of the report, in the `## Revisiones` section of `tasks.md` and in the commit trailers. A test that only checks enqueueing does not cover a delivery scenario.


</details>

## What is a block and a level?

<details class="deep-dive">
<summary>See the definition</summary>


The **block** is the `## N.` heading in `tasks.md`; the **level** is each task's label (`[HARD]`, NORMAL or `[FAST]`). Both are written during planning, not while coordinating. The level decides the model and the review cadence. [See the method](metodo.html#level-and-review).


</details>

## Who chooses architectural decisions in `/opsx-propose`?

<details class="deep-dive">
<summary>See how it is decided</summary>


The human, never the agent in silence. When `design.md` requires a structural decision not already settled in the repository —concurrency model, persistence, queues, new dependencies or module boundaries—, the coordinator presents 2–3 options with their trade-offs and waits for a choice before generating the artifacts. When the pattern already exists in the codebase, it follows it without asking and records the chosen option and the discarded ones in `design.md`.


</details>