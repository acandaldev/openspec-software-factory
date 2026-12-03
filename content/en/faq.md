# Frequently asked questions

If you do not know which command is next, run `/estado`. It runs `docs-sync --estado` and returns a fixed table per change, the change's command sequence and the next command. Each change's history lives in `openspec/changes/<change>/comandos.md`: what was proposed, executed, blocked or skipped.

## Which command should I use?

| If you want to… | Command | Who runs it |
|---|---|---|
| Create the change and its artifacts | `/opsx-propose` | main session |
| Know what is next | `/estado` | main session |
| Review the contract before coding | `/openspec-review` | `openspec-reviewer` |
| Implement a task or a batch | `/implementar` | `implementer` |
| Review code and tests | `/revisar` | `reviewer` |
| Chain the ready tasks of a block (and manage its lane) | `/coordinar` | main session |
| Improve the harness from the trace | `/curar` | main session |
| Close the change | `/opsx-verify` → `/opsx-sync` → `/opsx-archive` | main session |
| Prepare or retire a lane separately (optional) | `/preparar-carril` · `/cerrar-carril` | main session |

The commands do not compete: each has a different scope.

| Scope | Commands | What they decide |
|---|---|---|
| Change | `/opsx-propose`, `/openspec-review` | what gets built and whether the contract is coherent |
| Block | `/coordinar` (and optional `/preparar-carril`, `/cerrar-carril`) | in what order the ready tasks run and automatic worktree management |
| Task | `/implementar` | how a task is implemented |
| Gate | `/revisar` | whether the evidence holds; it is not optional |
| Closure | `/curar`, `/opsx-verify`, `/opsx-sync`, `/opsx-archive` | which rule changes and when to archive |

## `/estado`: the deterministic observer

`/estado` runs `node scripts/docs-sync.mjs --estado` and shows its output **verbatim**. It does not interpret the state or execute the recommendation.

| CAMBIO         | TAREAS | BLOQUE | CARRIL                | PR | CI | ESTADO | MOTIVO |
|----------------|--------|--------|-----------------------|----|----|--------|--------|
| `acme-billing` | 4/7    | 2      | `feat/acme-billing-2` | —  | —  | listo  | —      |

```text
COMANDO: /coordinar acme-billing 2
MOTIVO: siguiente tarea lista del bloque 2

SECUENCIA acme-billing · 4/7
[hecho]     /openspec-review acme-billing
[hecho]     /coordinar acme-billing 1
[hecho]     mergear bloque 1
[siguiente] /coordinar acme-billing 2
[pendiente] mergear bloque 2
[pendiente] /opsx-archive acme-billing
```

`SECUENCIA` is drawn per plan block —artifact review, implementation and `mergear bloque N` of each block, plus archive— and keeps closed blocks: a block is `[hecho]` when all its tasks are done, its merge once it reaches `main`, and the review only when the `artefactos` row is `APROBADO`. `[siguiente]` highlights the recommended `COMANDO` or `mergear bloque N` when `ESTADO = mergear`; a complete change without `APROBADO` goes back to review instead of recommending archive. When an unmerged active worktree exists, it reads that worktree's `tasks.md` so progress stays accurate even when `/estado` runs from `main`. `MOTIVO` explains the recommendation (noting when the command will open a lane or retire a previous merged one). Git commands, lane plumbing, gates and the PR are run by the coordinator and do not appear; `comandos.md` is an audit trail and is not read.

`ESTADO` has six fixed values for active changes: `completo`, `listo`, `mergear`, `aparcado`, `esperando` and `bloqueado`. `--historial` adds archived changes with `ESTADO = archivado` and an `ARCHIVADOS: N` line; if curation is pending, it shows `CURACIÓN: …`. A real failure (red CI or a dirty tree) leaves `ESTADO = bloqueado` and `COMANDO: —` with no `[siguiente]`; when a block is finished and clean waiting for your PR merge, it shows `ESTADO = mergear` and marks `[siguiente] mergear bloque N (#PR)`. A `completo` change recommends `/opsx-archive` (which retires any open merged lane): curation is enforced at archive time; verification is advisory and covered by review and CI. The table never uses the last `main` CI as if it were the lane's; without a PR, `CI` is `—`. PR and CI are read with `gh` (with a REST fallback to `gh run list` when a fine-grained PAT restricts GraphQL); without `gh`, those columns show `?` or `—`.

## What about the block worktree?

`/coordinar` and `/implementar` manage the worktree automatically through `scripts/worktree-deps.mjs open`: when `paralelo/<change>-<block>` does not exist yet, they fast-forward the main branch with `--ff-only`, automatically retire any previous merged and clean lane, verify a clean root and approved artifacts, link dependencies in strict mode, index with CodeGraph when installed, roll back on failure and move the session. At change closure, `/curar` and the step before `/opsx-archive` retire the final merged lane with `worktree-deps.mjs close <change>`. `/preparar-carril` and `/cerrar-carril` still exist as optional maintenance commands if you ever want to open or retire a lane manually. If the previous block's lane exists and is **not** merged into `main`, the state leaves `COMANDO: —` with `MOTIVO: mergea el bloque N`: first merge the previous block's PR and the next lane comes from updated `main`.

## Is `/coordinar` always first?

No. It is first **for a block that has already been planned**. Before it come `/opsx-propose` and `/openspec-review`.

`/coordinar` is not the coordinator of the whole project: it runs the ready tasks of a block, in plan order, and stops at the checkpoints: a freshly reviewed `[HARD]` task, the third round of `CAMBIOS NECESARIOS`, a permission, a collision, a red CI or the end of the block.

## Does `/coordinar` decide whether to implement, review or curate?

No. That decision is not its own:

- **Implement** is decided by the plan: the task is pending and its dependencies are done.
- **Review** is decided by the level: `[HARD]` per task; NORMAL and `[FAST]` per block. It is not optional.
- **Curate** belongs to block or change closure, not the task loop, and it proposes without changing rules.

If a coordinator could decide whether to review, it could skip the gate. That is why `/estado` recommends and `/coordinar` executes, but neither replaces the plan or the level.

## The three usual confusions

### `/implementar` vs `/coordinar`

`/implementar` does one specific task or batch. `/coordinar` chains the ready tasks of a block and stops at the checkpoints. For a `[HARD]` task, the usual path is `/implementar` and `/revisar`; `/coordinar` can start with it, but it will stop after its review.

### `/revisar` vs `/openspec-review`

`/revisar` looks at code and tests after implementation. `/openspec-review` looks at proposal, specs, design and tasks before coding or when closing the change. One checks the evidence; the other checks the contract.

### Where do a review's `WARNING`s go?

Into `tasks.md`, not into the conversation. `openspec-reviewer` closes with a findings table and the counters (`0 C · 7 W · 6 S`); the coordinator copies it to `## Hallazgos` with a disposition per row, taken from § Triage: `corregido`, `Ahora`, `Bloque N`, `Después` or `Fuera`. `APROBADO` requires no `CRITICAL` and no row left without a disposition: an `Ahora` is fixed before opening the lane, a `Bloque` becomes a task criterion, and `/curar` checks on archive that none is still open. The user is asked once per round, as a batch, only when the finding changes scope, touches the contract, the priority is unclear or the fix forces rework of already written work.

### `/curar` vs `/revisar`

`/curar` does not review code: it reads the trace and proposes 0–3 rows for `docs/harness.md`. It does not change a rule without approval. `/revisar` issues a verdict on the implemented scope.

## What if `/revisar` returns `CAMBIOS NECESARIOS`?

The task is reopened, fixed with the same `implementer` and the delta is reviewed. The brief is not softened and the cap is three rounds; if the third is still red, it stops and the user decides.

## Where does the evidence live?

In the **scenario → evidence** matrix of the report, in the `## Revisiones` section of `tasks.md` and in the commit trailers. A test that only checks enqueueing does not cover a delivery scenario.

## What is a block and a level?

The **block** is the `## N.` heading in `tasks.md`; the **level** is each task's label (`[HARD]`, NORMAL or `[FAST]`). Both are written during planning, not while coordinating. The level decides the model and the review cadence. [See the method](metodo.html#level-and-review).

## Who chooses architectural decisions in `/opsx-propose`?

The human, never the agent in silence. When `design.md` requires a structural decision not already settled in the repository —concurrency model, persistence, queues, new dependencies or module boundaries—, the coordinator presents 2–3 options with their trade-offs and waits for a choice before generating the artifacts. When the pattern already exists in the codebase, it follows it without asking and records the chosen option and the discarded ones in `design.md`.
