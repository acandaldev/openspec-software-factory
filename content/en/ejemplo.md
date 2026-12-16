# A complete change in 5 minutes

Imagine you have a notes API and want to add **tags** (`POST /notes` accepts `tags` and `GET /notes?tag=work` filters). Here is the entire lifecycle with the factory, step by step and with no black boxes.

<!-- TOC -->

## 1. Propose the change

Open OpenCode on `main` and describe what you need:

```
/opsx-propose "add tags to notes and filter by tag"
```

OpenSpec generates four files under `openspec/changes/tags/`:

- `proposal.md`: why we are doing this and what is out of scope.
- `specs/`: verifiable scenarios (e.g. *filtering by `work` returns only notes with that tag; an empty tag returns `400`*).
- `design.md`: which files and contracts change.
- `tasks.md`: the plan split into small blocks, with difficulty level and test layer:

```markdown
## 1. Model, validation and filter
> Entrega: create and filter notes by tag · Dominios: api, notes

- [ ] 1.1 [HARD] Add `tags` to the model and validate format (test: unit)
- [ ] 1.2 Endpoint `GET /notes?tag=` filtering by tag (test: integration) (dep: 1.1)
- [ ] 1.3 Document the `tag` query parameter in the API guide (test: none) (dep: 1.2)
```

## 2. Review the plan before coding

Before writing a single line of code, pass the design gate:

```
/openspec-review tags
```

The read-only `openspec-reviewer` subagent checks that every requirement in the spec has a scenario and an assigned task. If everything lines up, it marks `artefactos = APROBADO` and commits the proposal on `main`. If an edge case is missing (such as uppercase or whitespace handling), you catch it **now**, when fixing the plan takes seconds.

## 3. Run the entire block with one command

Start the coordinator on block 1:

```
/coordinar tags 1
```

From here, the factory runs in supervised autopilot:

1. **Opens a clean lane:** creates worktree `paralelo/tags-1` and branch `feat/tags-1`, verifies nobody else is touching `Dominios: api, notes`, and links shared dependencies.
2. **Computes the next step:** runs `docs-sync --decide` (deterministic, 0 tokens) to pick the exact batch and model.
3. **Executes `1.1 [HARD]`:** launches `implementer` with your strongest model, runs build + tests + formatter, and commits with traceability trailers.
4. **Reviews `1.1` with another model:** launches `reviewer` on a frozen copy of the commit. Because `1.1` is `[HARD]`, it is reviewed immediately.

### What happens when the reviewer catches a real bug

Suppose `implementer` forgot to normalize `" Work "` to `"work"` and no test covered it. The `reviewer` returns **`CAMBIOS NECESARIOS`** pointing to the exact failure and cause (`Review-Causa`).

The coordinator **handles it without bothering you**: it reopens `1.1`, sends the findings back to `implementer` to fix the code and add the test, and runs `reviewer` again. This time it comes back **`APROBADO`**.

*(If the same cause fails 2 rounds in a row or hits 3 total rounds, the loop stops and asks you instead of burning tokens in circles.)*

After approving `1.1 [HARD]`, with `automation.pauseAfterHard: true` (default) the coordinator pauses for inspection and you resume with `/coordinar tags 1`; with `pauseAfterHard: false` it chains straight to the next task.

5. **Finishes the block:** runs `1.2` and `1.3` in the same NORMAL batch, runs the full test suite, passes the final block review, pushes the branch and waits for CI to turn green.
6. **Prepares the PR:** opens the Pull Request to `main` (or asks first if `automation.openPr` is `"ask"`).

## 4. Merge and close the change

On GitHub you review a small, clean, green PR and merge it with a **merge commit** (to keep the trailers). Back on `main`, close with two commands:

```
/curar tags
/opsx-archive tags
```

- **`/curar`** reads the change trace and notices the normalization bug could happen in other endpoints. It proposes a concrete rule for `docs/harness.md`; nothing is saved unless you approve it. It also removes the merged worktree.
- **`/opsx-archive`** archives `tags`, syncs the living spec into `openspec/specs/`, and updates `MEMORY.md` and `docs/index.md` automatically.

## What if I lose track halfway?

At any time — Monday morning or after switching branches — run `/estado`:

````text
| CAMBIO | TAREAS | BLOQUE | CARRIL        | PR  | CI    | ESTADO  | MOTIVO                   |
|--------|--------|--------|---------------|-----|-------|---------|--------------------------|
| `tags` | 3/3    | 1      | `feat/tags-1` | #12 | verde | mergear | mergea el bloque 1 (#12) |

```text
COMANDO: —
MOTIVO: mergea el bloque 1 (#12)

SECUENCIA tags · 3/3
[hecho]     /openspec-review tags
[hecho]     /coordinar tags 1
[siguiente] mergear bloque 1 (#12)
[pendiente] /opsx-archive tags
```
````

No scrolling through old chats and zero tokens spent: git and `tasks.md` are the single source of truth.

<p class="actions"><a class="cta" href="adopcion.html">Start in my project</a><a class="cta ghost" href="metodo.html">Understand the method</a><a class="cta ghost" href="faq.html">FAQ</a></p>
