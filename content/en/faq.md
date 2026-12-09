# Frequently asked questions

<!-- TOC -->

## Which command should I use?

| I want to… | Command |
|---|---|
| Know where I am and what comes next | `/estado` |
| Propose a new feature or change | `/opsx-propose "<description>"` |
| Validate spec, design and tasks before coding | `/openspec-review <change>` |
| Run a full block (or a single task) | `/coordinar <change> <block>` *(or `<task>`)* |
| Trigger a manual review only | `/revisar <change> <scope>` |
| Extract lessons when closing a change | `/curar <change>` |
| Archive the change and update living specs | `/opsx-archive <change>` |

## How to read `/estado`?

`/estado` reads git, `tasks.md` and GitHub (`gh`) at **zero tokens**:

- **From `main`:** you see all active changes and lanes (including branches pushed to `origin` by teammates).
- **From inside a block worktree:** it automatically scopes to **your lane only** to keep noise out, summarizing everything else under `OTROS CARRILES`.
- At the bottom it always prints the **`Siguiente:`** line with the exact next command to run.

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

It never guesses: it runs `node scripts/docs-sync.mjs --decide`, a deterministic script that inspects git and `tasks.md` and returns the exact JSON with the action (`review`, `implement` or `noop`, among others), task batch and configured model from `harness.config.json`. `(externa)` tasks never enter the batch: they are verified after deploying and `--decide` returns `external-pending` without proposing `/coordinar`.

## Can 2–4 developers work in parallel?

Yes, with **one owner per block**. Independent changes run in parallel on separate branches and PRs. When opening a lane, `worktree-deps open` checks `> Dominios:` against open lanes locally and on `origin` to warn or stop before two PRs collide.

## How do I ship an urgent fix or stop the loop?

- **To stop:** say "stop" at any moment; the coordinator halts immediately.
- **For an urgent fix:** create a `fix/<topic>` branch, fix with tests, run `/revisar` and open a PR to `main` without touching the active change.

Looking for script flags, JSON schemas or internal audit rules? Check the [Technical Reference on GitHub]({{repo}}/blob/main/docs/referencia-tecnica.md).
