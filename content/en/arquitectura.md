# The four parts

| Part | Where it lives | What it does |
|---|---|---|
| **Specs and plan** | `openspec/changes/<change>/` | Defines what must be true (`specs/`), how it fits (`design.md`) and block/task order (`tasks.md`). |
| **Contract and memory** | `AGENTS.md` and `MEMORY.md` | Repo rules, models per level and live operational state (~60 lines, never an endless log). |
| **Role-based subagents** | `.opencode/agents/` | Separate designing, coding and reviewing with distinct models and permissions. |
| **Deterministic scripts** | `scripts/` (`docs-sync`, `worktree-deps`, `check-secrets`) | Open and clean worktrees, compute the next step at 0 tokens and enforce limits and secret checks. |
