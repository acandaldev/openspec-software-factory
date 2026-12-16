# The flow and where the loop stops

Work progresses through four chained cycles:

1. **Design (`/opsx-propose` + `/openspec-review`):** turn an idea into specs, design and blocks of 2–6 tasks. Nobody writes code until artifacts are `APROBADO` and no "Ahora" findings are pending; with corrections awaiting re-review, `/estado` recommends `/openspec-review`.
2. **Build and review (`/coordinar <change> <block>`):** opens an isolated worktree (`feat/<change>-<block>`), queries `docs-sync --decide` for batch and model, delegates to `implementer` and audits through `reviewer` on a frozen copy.
3. **Integrate (PR + merge commit):** the block ships with green CI and a reviewed PR into `main`. `main` receives merges without deploying; pre-production deploys once when closing the full change.
4. **Learn and archive (`/curar` + `/opsx-archive`):** turns repeatable findings into rules approved by you, removes the merged lane and updates living specs.

### Two gears

- **Full OpenSpec change:** proposal, artifact review, blocks in isolated lanes, review and curation. This is the gear for features, contract, schema or migration changes.
- **Quick lane (`/coordinar --fix <topic> "<description>"`):** for fixes or bugs of ≤2 production files without a schema, migration or public contract change. It uses the `fix/<topic>` branch and `paralelo/fix-<topic>` worktree, implements, reviews with `/revisar` and prepares the PR without opening an OpenSpec change. If the fix grows or touches a contract, it stops and proposes an OpenSpec change.

### Where `/coordinar` stops

The coordinator chains ready tasks in a block without asking at every step, but **always stops** in these cases:

- **Repeated failure:** 2 consecutive rounds with the same `Review-Causa`, or 3 total rounds in `CAMBIOS NECESARIOS`.
- **Autonomy gate:** when `harness.config.json → automation` sets the next action to `"ask"` or `true` (`openPr`, `merge`, `pauseAfterHard`, `ambiguity` or `domainCollision`).
- **Artifact gate:** an uncorrected "Ahora" finding leaves the query at `COMANDO: —`; if corrections are awaiting re-review, `/estado` recommends `/openspec-review` and no lane is opened, nor is anything implemented or archived, and only the round limit returns `COMANDO: —`. "Bloque N", "Después" or "Fuera" findings do not stop the loop.
- **Technical block:** red CI, dirty working tree, `Dominios` collision with another open lane, or an out-of-plan finding.
- **Human stop:** saying "stop" halts execution immediately.
