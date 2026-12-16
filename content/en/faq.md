# Frequently asked questions

<!-- TOC -->

## Which command should I use?

| I want to… | Command |
|---|---|
| Know where I am and what comes next | `/estado` |
| Propose a new feature or change | `/opsx-propose "<description>"` |
| Validate spec, design and tasks before coding | `/openspec-review <change>` |
| Run a full block (or a single task) | `/coordinar <change> <block>` *(or `<task>`)* |
| Small fix or bug (≤2 files, no contract change) | `/coordinar --fix <topic> "<description>"` |
| Trigger a manual review only | `/revisar <change> <scope>` |
| Extract lessons when closing a change | `/curar <change>` |
| Archive the change and update living specs | `/opsx-archive <change>` |

## How to read `/estado`?

`/estado` reads git, `tasks.md` and GitHub (`gh`) at **zero tokens**:

- **From `main`:** you see all active changes and lanes (including branches pushed to `origin` by teammates).
- **From inside a block worktree:** it automatically scopes to **your lane only** to keep noise out, summarizing everything else under `OTROS CARRILES`.
- **When an executable action remains:** the footer shows **`COMANDO:`** with the exact command. The **`SIGUIENTE:`** line is reserved for `--siguiente` output.
- **When only a human or external verification is left:** it shows **`COMANDO: —`** and the **`MOTIVO`** explains why. A merge does not deploy on its own.

The status separates the **result** (what remains to do) from the **location** (where you are): the human card uses the branch and the JSON exposes `current.worktree`. Having the folder open does not mean pending work, nor does having merged mean it is already deployed.

`/estado` invokes the main tree's engine with `--canonical-status`, keeping your `cwd` and flags, so an outdated copy in a worktree does not interpret the status with stale rules. **Direct execution** of `node scripts/docs-sync.mjs --estado` stays local and is meant to test a copy under development.

If local main is behind `origin`, the canonical query stops with `stale-main` and `COMANDO: —` instead of deciding with stale data; `--json` adds `freshness` additively.

`(externa)` tasks are verified **after deploying** and `--decide` returns `external-pending` without proposing another `/coordinar`.

*(To view every lane from inside a worktree, run `node scripts/docs-sync.mjs --estado --all`.)*

## What happens if `reviewer` rejects a task or block?

`reviewer` returns `CAMBIOS NECESARIOS` with findings and a root cause (`Review-Causa`). `/coordinar` automatically reopens the affected tasks, sends the diagnosis back to `implementer` and runs the review again.

To prevent infinite loops:
- If **2 consecutive rounds fail with the same `Review-Causa`**, the loop switches to `bloqueado` and asks you.
- The hard cap is **3 rounds**.

## What is the difference between `/coordinar notes 1` and `/coordinar notes 1.1`?

- **`/coordinar notes 1`** runs the **entire block**: opens the lane, chains ready tasks in batches by difficulty, reviews and prepares the PR.
- **`/coordinar notes 1.1`** runs **only that task** and stops when done (useful when you want to supervise a critical piece step by step).

## How does `/coordinar` pick the next batch and model?

It never guesses: it runs `node scripts/docs-sync.mjs --decide`, a deterministic script that inspects git and `tasks.md` and returns the exact JSON with the action (`review`, `implement` or `noop`, among others), task batch and configured model from `harness.config.json`. For a single task use `--decide --task <id>`: it scopes the batch to that task or returns `task-blocked`, `wrong-lane`, `task-done` or `verify-external` without the coordinator filtering the list in prose. `(externa)` tasks never enter the batch: they are verified after deploying and `--decide` returns `external-pending` with `action: "verify-external"` without proposing `/coordinar`.

## Can 2–4 developers work in parallel?

Yes, with **one owner per block**. Independent changes run in parallel on separate branches and PRs. When opening a lane, `worktree-deps open` checks `> Dominios:` against open lanes locally and on `origin` to warn or stop before two PRs collide.

## How do I ship an urgent fix or stop the loop?

- **To stop:** say "stop" at any moment; the coordinator halts immediately.
- **For an urgent fix or small bug (≤2 files, no contract change):** use the quick lane `/coordinar --fix <topic> "<description>"`. It opens `fix/<topic>` and `paralelo/fix-<topic>`, implements, reviews with `/revisar fix/<topic>` and prepares the PR without touching the active OpenSpec change. If the fix grows, stop and propose an OpenSpec change.

## What if coding reveals a gap or mistake in the spec?

Stop the loop, adjust `specs/` and `tasks.md` in the change to close the gap or fix the mistake, run `/openspec-review` on the updated change and resume `/coordinar` with the reviewed plan. If the adjustment changes scope or a contract, the user decides first using the `AGENTS.md` triage.

Looking for script flags, JSON schemas or internal audit rules? Check the [Technical Reference on GitHub]({{repo}}/blob/main/docs/referencia-tecnica.md).
