# Roles and models by level

The main session never codes or reviews itself: it coordinates and delegates to least-privilege subagents.

| Role | What it does | What it CANNOT do |
|---|---|---|
| **Coordinator** (`/coordinar`) | Opens the lane, reads `docs-sync --decide`, writes briefs and runs gates. | Never implements code or edits review reports. |
| **`openspec-reviewer`** | Audits coherence across proposal, specs, design and tasks before coding. | Read-only: never edits code or specs. |
| **`implementer`** | Implements a task batch, passes tests and commits with trailers. | Never pushes, never merges and cannot edit `AGENTS.md` or `.opencode/`. |
| **`reviewer`** | Audits commits in a frozen copy against specs, tests and mutation. | Never edits the branch; outputs `APROBADO` or `CAMBIOS NECESARIOS`. |

### Models by difficulty

Each task in `tasks.md` declares its level to balance power and cost:

| Level | Batch size | Review | Recommended model |
|---|---|---|---|
| **`[HARD]`** | 1 at a time | Immediate after each task | Strongest model for both implementing and reviewing. |
| **NORMAL** | Batches of 1–3 | At block close *(and after the lane's first batch)* | Balanced model for implementing; fast model for reviewing. |
| **`[FAST]`** | Batches of 3–5 | At block close | Fast model for both. |

Exact models are chosen via `node bootstrap.mjs`, and the coordinator always verifies that the reviewer ran on the required model.
