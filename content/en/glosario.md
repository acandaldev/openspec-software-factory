# Glossary

<details class="deep-dive">
<summary>See the glossary</summary>

<a id="glossary-content"></a>

> The terms the website and the harness use, in one table. If a document uses a different word for the same thing, it is a vocabulary bug.

| Term | What it means |
|---|---|
| **Change** | The whole job: proposal, specs, design and tasks. It lives in `openspec/changes/<change>/` and is archived on close. |
| **Block** | A deliverable phase of the change, defined by `## N.` in `tasks.md`. It is the integration unit: 1 block = 1 worktree = 1 branch = 1 PR. |
| **Lane** | The physical materialization of the block: a worktree in `paralelo/<change>-<block>` and a `feat/<change>-<block>` branch. |
| **Worktree** | The separate working copy where the lane lives, so the block does not mix with the main branch. |
| **Task** | A small, observable step inside a block. One commit per task. |
| **Batch** | Several `NORMAL` or `[FAST]` tasks implemented and reviewed together inside a block. |
| **Level** | `[HARD]`, `NORMAL` or `[FAST]`; it decides the model, the batch size and the review cadence. |
| **Brief** | The closed instruction the coordinator hands to the implementer: change, task, level, model and criterion. |
| **Gate** | A mandatory check before committing: build, tests, format or spec. |
| **Mutation** | Deliberately breaking the code to verify that the test catches the failure. |
| **Verdict** | The reviewer's decision: `APROBADO` or `CAMBIOS NECESARIOS`. |
| **Finding** | A problem detected in review, with severity (`C`, `W`, `S`) and disposition. |
| **Disposition** | What happens to a finding: `corregido`, `Ahora`, `Bloque N`, `Después` or `Fuera`. |
| **Triage** | The classification of anything that was not in the plan —finding, bug or request— before touching it; if it changes scope or contract, the user decides. |
| **Delta** | The fix of a task after a verdict with findings. |
| **Trace** | The record of what was done, with which agent, cost and result. |
| **Curator** | The role that turns the trace into proposals to improve the harness. |
| **State** | A change's situation in `/estado`: `listo`, `mergear`, `esperando`, `aparcado`, `bloqueado`, `completo` or `archivado`. See [the state table](faq.html#state-table). |
| **Spec** | The verifiable contract of what must be true; OpenSpec organizes it into requirements and scenarios. |
| **Harness** | The set of agents, permissions, commands and scripts that execute the method. In v0.1, OpenCode. |


</details>