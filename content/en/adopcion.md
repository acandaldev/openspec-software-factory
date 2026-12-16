# Getting started

> The executable **v0.1** template is published at [openspec-software-factory-template]({{repo}}). It does not install any platform: it is a repository with rules, subagents and scripts in git.

<!-- TOC -->

## Is it for me?

<div class="fit-grid">
  <div class="fit-card yes" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg> Yes, if…</p>
    <ul>
      <li>you maintain a product with recurring changes and tests (or want to set them up);</li>
      <li>you use coding agents and want real control over what they touch and which model they use;</li>
      <li>you want small, traceable, reviewed PRs before merging to <code>main</code>.</li>
    </ul>
  </div>
  <div class="fit-card no" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg> No, if…</p>
    <ul>
      <li>it is a one-afternoon script or throwaway prototype without specs;</li>
      <li>nobody is going to run tests or review PRs;</li>
      <li>you want an agent writing code alone without a contract or limits.</li>
    </ul>
  </div>
</div>

> Not sure? Read the [5-minute end-to-end example](ejemplo.html) and decide afterwards.

## Setup (15 minutes)

<svg class="diagram" viewBox="0 20 760 90" role="img" aria-label="Four steps to set up and try the method">
  <line x1="95" y1="50" x2="665" y2="50" stroke="#22303a" stroke-width="2"/>
  <line pathLength="1" x1="95" y1="50" x2="665" y2="50" stroke="#6ee7a8" stroke-width="2"/>

  <g style="animation-delay:.05s">
    <circle cx="95" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="95" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">1</text>
    <text x="95" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Repo + OpenSpec</text>
  </g>
  <g style="animation-delay:.15s">
    <circle cx="285" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="285" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">2</text>
    <text x="285" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Bootstrap</text>
  </g>
  <g style="animation-delay:.25s">
    <circle cx="475" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="475" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">3</text>
    <text x="475" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Verify gates</text>
  </g>
  <g style="animation-delay:.35s">
    <circle cx="665" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="665" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">4</text>
    <text x="665" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">First change</text>
  </g>
</svg>

1. **Create the repository** from [the template]({{repo}}) and run `openspec init` if the project does not use OpenSpec yet.
2. **Connect your models and run the configurator**: open OpenCode, connect your provider (`/connect`, e.g. GitHub Copilot, OpenRouter or Anthropic) and run:

```bash
node bootstrap.mjs
```

The wizard asks for your project name, stack, build/test/format commands and models per level (validated against `opencode models`). It writes `harness.config.json` and replaces all placeholders.

3. **Check that all gates are green**:

```bash
node scripts/docs-sync.mjs --check
node scripts/check-secrets.mjs
npm test
```

4. **Run your first change** in OpenCode: `/opsx-propose "<idea>"` → `/openspec-review <change>` → `/coordinar <change> 1`.

## Choose your level of autonomy

In `harness.config.json`, five switches under `automation` control how much the agent does on its own. They start conservative and can be loosened once you trust your test suite:

| Switch | Conservative (default) | Autonomous | What it controls |
|---|---|---|---|
| `openPr` | `"ask"` | `"auto"` | Ask or automatically open the PR when a block finishes. |
| `merge` | `"ask"` | `"auto"` | Ask before merging the PR (recommended to keep as `"ask"`). |
| `pauseAfterHard` | `true` | `false` | Pause after each reviewed `[HARD]` task or keep chaining the block. |
| `ambiguity` | `"fail"` | `"ask"` | Stop or ask for clarification when an instruction is ambiguous. |
| `domainCollision` | `"stop"` | `"warn"` | Block or only warn if another open lane touches the same domain. |

`openPr: "auto"` and `merge: "auto"` keep the shell confirmation (`ask`) in `opencode.jsonc` for `gh pr create*` and `gh pr merge*` for safety, unless you explicitly change that permission.

## Teamwork (2–4 developers)

Designed for small teams with zero extra infrastructure:

- **One owner per block.** Each block runs in its own branch and worktree; independent changes move in parallel and merge through PRs.
- **No stepping on each other.** Each block declares the areas it touches (`> Dominios:`). Opening a new lane checks for collisions against open lanes both locally and in `origin`.
- **No shared-index conflicts.** `docs/index.md` and `MEMORY.md` are only updated on `main` when closing a change, never inside feature branches.

## Requirements

<details class="deep-dive">
<summary>View v0.1 technical requirements (OpenCode)</summary>

| You need | Purpose |
|---|---|
| **OpenSpec** (`npm i -g @fission-ai/openspec@latest`) | Specifications, validation and archiving changes. |
| **OpenCode** ([opencode.ai/docs](https://opencode.ai/docs/)) | v0.1 adapter: subagents, permissions and commands. |
| **Node.js 22+** | Harness scripts (`bootstrap`, `docs-sync`, `worktree-deps`, tests). Your product does not need it. |
| **Git + Bash** (Git Bash or WSL on Windows) | Branches, worktrees and chained gates. |
| **GitHub CLI (`gh`)** *(optional)* | Lets `/estado` display PR and CI status. Without `gh`, those columns show `?` or `—`. |

<a id="opencode-adapter"></a>

The method itself (specs, contract, gates, trace and curator) is portable; only `.opencode/` and `opencode.jsonc` depend on OpenCode. Advanced configuration and upgrades live in the [template README]({{repo}}#readme) and the [Technical Reference]({{repo}}/blob/main/docs/referencia-tecnica.md).

</details>
