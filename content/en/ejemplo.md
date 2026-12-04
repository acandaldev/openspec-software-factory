# Example: from idea to archived change

> **In 30 seconds.** The full `acme-notes` case: two blocks and eleven tasks, from `/opsx-propose` to `/opsx-archive`. If you only want to see the loop, start with the [quick example](#quick-example-5-minutes).

> This walkthrough assumes you already created the repository from the template and ran `node bootstrap.mjs`. If you have not, start with [How to adopt it](adopcion.html).

## Quick example (5 minutes)

A minimal change, `greetings`: one block and three tasks. It is the same loop as the full case, without the ceremony.

```md
## 1. Greet by name
> Entrega: end-to-end personalized greeting · Dominios: api, ui

- [ ] 1.1 [HARD] GET /hello?name= endpoint (test: integration)
- [ ] 1.2 NORMAL Validation and 400 error (test: unit+integration)
- [ ] 1.3 [FAST] Form in the UI (test: e2e)
```

```text
/opsx-propose "greetings by name"
/openspec-review greetings
/coordinar greetings 1.1
/revisar greetings 1.1
/coordinar greetings 1
# open the PR, wait for CI and merge
/curar greetings
/opsx-sync greetings
/opsx-archive greetings
```

`/curar` runs at change closure. `/openspec-review` only repeats if the artifacts changed, and `/opsx-verify` is optional.

<div class="story quick-flow" data-reveal>
  <div class="story-step">
    <span class="story-label">Spec</span>
    <strong>Propose</strong>
    <p><code>/opsx-propose</code> creates proposal, spec, design and tasks.</p>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <span class="story-label">Review</span>
    <strong>Review</strong>
    <p><code>/openspec-review</code> approves the contract or leaves findings.</p>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <span class="story-label">Build</span>
    <strong>Implement</strong>
    <p><code>/coordinar</code> and <code>/revisar</code> close <code>1.1</code>; <code>/coordinar</code> with the block does the rest.</p>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <span class="story-label">Close</span>
    <strong>Close</strong>
    <p>Merge, <code>/curar</code> and the archive sequence.</p>
  </div>
</div>

> The full example, with two blocks and eleven tasks, follows below. The terms —change, block, lane, task, level, gate, mutation— are in the [glossary](metodo.html#glossary).

## The full case: acme-notes

`acme-notes` is a small notes app: an API, a UI and a two-person team. It is not a real case; it is an imaginary project to show the full sequence without domain noise.

> The commands in this walkthrough are those of the OpenCode adapter for v0.1. The method —spec, gates and trace— is the same with another harness.

The change is called `notes`. It has **two blocks** and **eleven tasks**. A block is a phase that can be integrated on its own; a task is a small piece with its own commit. The example shows when each command is called and what each step leaves behind before moving on; the deploy is decided when the lane closes.

## The plan is written before coding

Everything starts with a request, not code. You describe what you want with `/opsx-propose "a notes app with tags, search and archive"`; OpenSpec derives the name `notes` and creates the proposal, the spec, the design and the tasks. Then a person reviews the result and adjusts blocks and levels.

The `tasks.md` for the example looks like this:

```md
## 1. Create and list notes
> Entrega: end-to-end note creation and listing · Dominios: migrations, notes-api, notes-ui

- [ ] 1.1 [HARD] Note model, migration and repository (test: integration)
- [ ] 1.2 NORMAL POST /notes with validation (test: unit+integration)
- [ ] 1.3 NORMAL GET /notes and list (test: integration)
- [ ] 1.4 [FAST] Form to create a note (test: e2e)
- [ ] 1.5 [FAST] Note list in the UI (test: unit)
- [ ] 1.6 [FAST] Empty state and error messages (test: unit)

## 2. Edit and archive
> Entrega: conflict-safe editing and archive filter · Dominios: migrations, notes-api, notes-ui

- [ ] 2.1 [HARD] Edit a note without losing changes (test: integration)
- [ ] 2.2 NORMAL Archive a note (test: integration)
- [ ] 2.3 [FAST] Active and archived filter (test: unit)
- [ ] 2.4 [FAST] Edit a note from the UI (test: e2e)
- [ ] 2.5 [FAST] Archive from the UI (test: e2e)
```

### How to read the levels

Levels decide the model, the batch size and when the review happens; the canonical table is in [Level and review](metodo.html#level-and-review). In this example, `1.1` and `2.1` are `[HARD]`; `1.2`, `1.3` and `2.2` are `NORMAL`; the rest are `[FAST]`.

Blocks, levels and the verification layer `(test: unit|integration|e2e|none)` are **written during planning**, normally with `/opsx-propose` and human review. The coordinator does not invent them: it reads the requested block and copies level and `Brief-Test`. If a level label is missing, the task is treated as `NORMAL`; if `(test: ...)` is missing, `docs-sync --plan` warns and `/openspec-review` checks that the layer matches the risk before a branch is opened.

> **Lane opening and retirement.** When block 1 starts with `/coordinar`, it runs `worktree-deps.mjs open notes 1` (creates `paralelo/notes-1`, links dependencies with `--strict`, indexes with CodeGraph when active and rolls back on failure). When block 2 starts after block 1 is merged, `worktree-deps.mjs open notes 2` fast-forwards `main`, automatically retires the merged `paralelo/notes-1` lane and opens `paralelo/notes-2`. At change closure, `/curar` and archiving retire the final lane with `worktree-deps.mjs close notes`. (`node scripts/worktree-deps.mjs open|close` remains available via CLI if you ever want to open or retire a lane manually.)

## Step by step

Ten steps; expand the one you need. The quick example above already shows the order.

<details class="deep-dive">
<summary><span class="step-index">1</span> Plan the change</summary>

**Command:** `/opsx-propose "a notes app with tags, search and archive"`

**What happens:** OpenSpec derives the name `notes` and creates a folder for the change with four pieces: `proposal.md` (what we want), `specs/notes/spec.md` (what must be true), `design.md` (how it will be done) and `tasks.md` (the work in order).

**What you look at:** `tasks.md` should have clear blocks, small tasks and one label per task. No code is touched yet.

**Why now:** without `tasks.md` there is nothing to implement or review. The contract is the input for the rest of the process.

</details>

<details class="deep-dive">
<summary><span class="step-index">2</span> Review the contract before coding</summary>

**Command:** `/openspec-review notes`

**What happens:** the spec reviewer reads proposal, spec, design and tasks. It does not look at code. It looks for contradictions: a capability without a spec, a task without verification or a decision that no task reflects.

**What you look at:** a verdict and, if there are findings, a list with file and line. If the plan is incoherent, fix it before implementing.

**Why now:** changing the plan is cheap; changing code built on a wrong plan is not.

</details>

<details class="deep-dive">
<summary><span class="step-index">3</span> Implement the <code>[HARD]</code> task of block 1</summary>

**Command:** `/coordinar notes 1.1`

**What happens:** the coordinator creates the block worktree (`paralelo/notes-1`) and branch (`feat/notes-1`). It then writes the brief for `1.1` and launches the `implementer` with the `[HARD]` model. The implementer writes the model, migration and repository, adds tests, runs the gates, deliberately breaks the code to check that the test fails and reverts it. At the end it commits.

**What you look at:** task `1.1` marked `[x]`, a `feat(notes): 1.1 — …` commit, the trace with agent, cost and result, and a clean tree.

**Why now:** `1.1` is `[HARD]`: it touches data. It runs alone and is reviewed alone so a database mistake does not leak into the next tasks.

</details>

<details class="deep-dive">
<summary><span class="step-index">4</span> Review <code>1.1</code></summary>

**Command:** `/revisar notes 1.1`

**What happens:** the `reviewer` reviews the commit range of the branch, not the uncommitted tree. It reads the requirements, runs the gates and the block mutation —or verifies the `[HARD]` ones— in a frozen copy and issues a verdict.

**What you look at:** `VEREDICTO: APROBADO` or `VEREDICTO: CAMBIOS NECESARIOS`. If there are findings, the delta goes back to the same implementer, the task is fixed and reviewed again. The maximum is three rounds.

**Why now:** `[HARD]` is reviewed per task. It is better to find a bug in `1.1` than in the block PR.

</details>

<details class="deep-dive">
<summary><span class="step-index">5</span> Finish block 1</summary>

**Command:** `/coordinar notes 1`

**What happens:** the coordinator reads the plan, sees that `1.1` is done and chains `1.2` to `1.6`. It groups the `NORMAL` and `[FAST]` tasks, launches the implementer and reviewer, and stops before opening the PR. When the block closes it runs the full suite and `docs-sync --check` (in a lane it does not write `docs/index.md` or `MEMORY.md`).

**What you look at:** `1.2` to `1.6` marked, their commits and the block review. Branch `feat/notes-1` is ready for the PR.

**Why now:** it is the shortcut for tasks that are not `[HARD]`. If you run `/coordinar notes 1` from the start, it would do `1.1` and stop after its `[HARD]` review; that is why the example does `1.1` by hand and leaves the rest to the coordinator.

If you prefer to control each task, run `/coordinar notes <task>` one at a time and close with `/revisar notes 1.2-1.6` (also reviewing the first batch when opening a new lane with it). It is the same work with more calls.

</details>

<details class="deep-dive">
<summary><span class="step-index">6</span> Open and merge the block 1 PR</summary>

**What happens:** branch `feat/notes-1` becomes a PR against `main`. CI runs the full suite. When it is green and the review is recorded, it is merged with a merge commit, never squash: the brief trailers would be lost.

**What you look at:** green CI and a merged PR; **no deploy yet**. The block integrates into `main`; the deploy is launched at lane close. Do not mix two blocks in the same PR.

</details>

<details class="deep-dive">
<summary><span class="step-index">7</span> Close block 1</summary>

**Command:** none. You do not need to curate or sync indexes after each block: the lane is retired automatically when block 2 opens (or earlier via CLI with `node scripts/worktree-deps.mjs close notes 1`), and `docs/index.md`/`MEMORY.md` sync automatically at change closure/archive.

**What happens:** the merge leaves `main` green with block 1. When block 2 starts, `/coordinar notes 2` will run `worktree-deps.mjs open notes 2`, retiring the merged `paralelo/notes-1` lane and opening `paralelo/notes-2`. Curation (`/curar notes`) happens at change closure, not per block.

**What you look at:** `main` green and the block trace ready; the lane will be retired in step 8 and there are no new `docs/harness.md` rows yet.

</details>

<details class="deep-dive">
<summary><span class="step-index">8</span> Implement the <code>[HARD]</code> task of block 2</summary>

**Commands:** `/coordinar notes 2.1` and then `/revisar notes 2.1`

**What happens:** the pattern of `1.1` repeats, now in worktree `paralelo/notes-2` and branch `feat/notes-2`. `2.1` edits a note without losing changes: it is `[HARD]` because a mistake can overwrite data.

**What you look at:** the same kind of evidence: marked task, commit, tests, mutation and verdict. If the reviewer asks for changes, fix them before moving on.

</details>

<details class="deep-dive">
<summary><span class="step-index">9</span> Finish block 2</summary>

**Command:** `/coordinar notes 2`

**What happens:** it chains `2.2` to `2.5`, groups the `NORMAL` and `[FAST]` tasks, reviews the block and stops before the PR. Then the PR is opened, CI is awaited and it is merged. At lane close, **one single deploy** of both blocks is launched and the served commit is verified.

**What you look at:** the five block tasks closed, the full suite green, the PR merged and the lane deploy green.

</details>

<details class="deep-dive">
<summary><span class="step-index">10</span> Curate and close the change</summary>

With the change implemented, merged and deployed to pre:

```text
/curar notes
/opsx-sync notes
/opsx-archive notes
```

`/openspec-review` only repeats if the artifacts changed; `/opsx-verify` is optional and advisory. `--estado` does not recommend archiving without `APROBADO`.

**What happens:** `/curar` reads the full change trace and proposes 0–3 rows for `docs/harness.md`; the human approves or rejects. `/opsx-sync` updates the living specs. `/curar` and `/opsx-archive` automatically sync `docs/index.md` and `MEMORY.md` on `main`, retire any remaining merged lane and archive the change.

**What you look at:** the change under `openspec/changes/archive/`, the updated specs and `docs/index.md`/`MEMORY.md` synchronized on `main`.

</details>

## The failure that teaches more than the happy path

During block 1, the reviewer finds that `1.2` returns `200` when validation fails. The path is not to create a new task or fix it quietly:

1. The verdict is `CAMBIOS NECESARIOS` and the cause is recorded as `test`: the test did not cover the status code.
2. Task `1.2` is reopened (`[ ]`), the endpoint and the test are fixed, and it is marked again.
3. The review of the fix is recorded as `1.2 (delta)`. No new requirements are added; the same thing is checked, better.
4. In `/curar notes`, the question is: "which rule allowed the brief not to specify the status code?"

The answer may be a row:

| Date | Origin | Gap | Decision | Where | Commit |
|---|---|---|---|---|---|
| 24-nov | Incident | The brief did not specify the validation status code | Add the HTTP contract to the acceptance criterion | `coordinar` | `pending` |

That is curation: not patching the symptom, closing the gap that made it possible.

## What you would not do in this example

- **Do not start with `/coordinar`** before creating and reading `tasks.md`.
- **Do not run `/coordinar notes 1` expecting it to skip the `[HARD]` stop**: it will stop after reviewing `1.1`.
- **Do not run `/curar` for every task or block**: it runs at change closure; `--semana` is an optional sweep.
- **Do not merge with red CI** or with a pending review.
- **Do not fix a finding by weakening the test** or changing the rule so the verdict passes.
- **Do not mix two blocks in the same PR**: each block has its branch; the deploy is a lane window.
