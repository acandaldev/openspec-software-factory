<a id="comparison-content"></a>

# What it adds to OpenSpec

OpenSpec provides the specifications (`proposal`, `specs`, `design`, `tasks`). The factory adds everything needed to execute them in production without losing traceability:

| Capability | OpenSpec alone | OpenSpec Software Factory |
|---|---|---|
| Specs and tasks before code | Yes | Yes + mandatory `/openspec-review` gate |
| Block isolation (worktrees) | No | Automatic (`worktree-deps`) + `Dominios` collision detection |
| Coder / reviewer separation | No | Distinct subagents with per-level models and frozen review copy |
| Deterministic state & decision engine | No | `/estado` and `docs-sync --decide` (0 tokens, scoped per lane) |
| Configurable autonomy | No | 5 switches in `harness.config.json → automation` |
| Learning after every change | No | `/curar` proposes rules from real git traces |
