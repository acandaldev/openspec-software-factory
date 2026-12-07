# How to adopt it

> The executable template v0.1 is published: [openspec-software-factory-template](https://github.com/acandaldev/openspec-software-factory-template). This page describes how the method is adopted.

Adoption consists in creating the project from the template, configuring it with a few values and verifying it. It is not a platform install: it is a repository with rules and gates.

<!-- TOC -->

## Is it for me?

The method is not a shortcut to write faster: it is a way to execute specifications with evidence. It is worth it when the work is recurring and there is someone willing to review.

<div class="fit-grid">
  <div class="fit-card yes" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg> Yes, if…</p>
    <ul>
      <li>you have recurring changes and a contract to maintain, not a one-afternoon script;</li>
      <li>you use agents to implement and want to know what they did, with which model and at what cost;</li>
      <li>you have CI and tests, or you are willing to set them up;</li>
      <li>there is a person who really reviews and can stop a PR;</li>
      <li>you need a trace: what was decided, what broke and why.</li>
    </ul>
  </div>
  <div class="fit-card no" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg> No, if…</p>
    <ul>
      <li>the work is a one-afternoon script or a prototype without specs;</li>
      <li>there are no tests or CI and you are not going to invest in them;</li>
      <li>nobody will review: the method without a gate is decoration;</li>
      <li>you want an agent to write alone and without a contract;</li>
      <li>you cannot maintain the harness: rules and scripts rot too.</li>
    </ul>
  </div>
</div>

> If in doubt, look at the [quick example](ejemplo.html#quick-example-5-minutes) and decide afterwards. Setting up the harness is not irreversible; using it without discipline is expensive.

If a term does not click, the [glossary](metodo.html#glossary) defines it in one line.

## What it costs

<div class="cost-grid">
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
    <strong>Time</strong>
    <p>15–30 minutes to set up the harness and 15 for the first change; the rest depends on the product.</p>
  </div>
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>
    <strong>Tokens</strong>
    <p>Every task goes through implementer and reviewer; cost grows with the number of tasks, not with repository size.</p>
  </div>
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>
    <strong>Discipline</strong>
    <p>Mandatory review, mutations, gates and one owner per block. If you will not respect them, do not adopt it.</p>
  </div>
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg>
    <strong>Maintenance</strong>
    <p>The harness is updated by hand on every release; the curator proposes rules and the human approves.</p>
  </div>
</div>

## Minimal route

This route sets up the OpenCode adapter for v0.1; installation details are in [Requirements](#requirements). Setting up the harness takes 15–30 minutes; the first change, another 15.

<svg class="diagram" viewBox="0 20 760 90" role="img" aria-label="Six steps to set up and start the method">
  <line x1="50" y1="50" x2="710" y2="50" stroke="#22303a" stroke-width="2"/>
  <line pathLength="1" x1="50" y1="50" x2="710" y2="50" stroke="#6ee7a8" stroke-width="2"/>

  <g style="animation-delay:.05s">
    <circle cx="50" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="50" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">1</text>
    <text x="50" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Repo</text>
    <text x="50" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">template</text>
  </g>

  <g style="animation-delay:.12s">
    <circle cx="182" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="182" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">2</text>
    <text x="182" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">OpenSpec</text>
    <text x="182" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">init</text>
  </g>

  <g style="animation-delay:.19s">
    <circle cx="314" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="314" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">3</text>
    <text x="314" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Bootstrap</text>
    <text x="314" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">config</text>
  </g>

  <g style="animation-delay:.26s">
    <circle cx="446" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="446" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">4</text>
    <text x="446" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Contract</text>
    <text x="446" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">review</text>
  </g>

  <g style="animation-delay:.33s">
    <circle cx="578" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="578" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">5</text>
    <text x="578" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Verify</text>
    <text x="578" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">gates</text>
  </g>

  <g style="animation-delay:.40s">
    <circle cx="710" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="710" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">6</text>
    <text x="710" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Change</text>
    <text x="710" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">propose</text>
  </g>
</svg>

1. **Create the repository** from the template.
2. **Initialize OpenSpec** if the project does not use it yet (`openspec init`).
3. **Connect your models in OpenCode**: open `opencode`, run `/connect` (e.g. **GitHub Copilot** subscription without API keys, OpenRouter or Anthropic) and check with `opencode models`.
4. **Run bootstrap**: `node bootstrap.mjs` (interactive —filters and picks from `opencode models`— or with flags).
5. **Review the contract**: `AGENTS.md`, agents and commands with no placeholders.
6. **Verify**: `docs-sync --check`, `check-secrets` and the tests. A change's archive does not close until `docs-sync --check` passes; update the general index and memory if the project has them.
7. **Start the method**: `/opsx-propose "<description>"` → `/coordinar <change> <task>` → `/revisar`.

The full block and `/curar` come later; those three commands are enough to start. If you do not know what is next, `/estado` tells you: once the change is reviewed, it recommends `/coordinar <change> <block>` directly (or `/coordinar <change> <task>` if the first task is `[HARD]`), which opens the lane automatically and retires the previous merged block; on closure, `/curar` and archiving retire the last merged lane. (`node scripts/worktree-deps.mjs open|close` remains available for manual maintenance.) Daily operation — docs, scripts and curator — lives in [How it runs](operacion.html). To see what it adds to OpenSpec, [see the comparison](metodo.html#comparison-content).

## Multiple users

The template is team-ready by convention, not by infrastructure (designed for 2–4 people):

- **One owner per block.** Two sessions do not work at the same time on the same task, branch or worktree; each lane and its PR have a single owner.
- **Independent changes in parallel.** Each change has its lane and its PR; blocks of the same change integrate in series, one PR per block, branching from `main` once the previous one is merged.
- **Script-checked `Dominios` collisions.** Each block declares `> Entrega: … · Dominios: …`; `worktree-deps open` checks them against unmerged lanes (local and on `origin`) and stops or warns according to `automation.domainCollision` in `harness.config.json` (alongside `openPr`, `merge`, `pauseAfterHard` and `ambiguity`).
- **No claims or merge queue.** The remote branch and the open PR are the only shared signal; `worktree-deps open` fails if the branch already exists on `origin`, and if two clones open the same block, the second one finds out when pushing.
- **Shared files and visibility.** `docs/index.md` and `MEMORY.md` are only written on `main`, automatically at change closure/archive (`/curar` and `/opsx-archive`); in lanes and on `--check` they only emit warnings. `comandos.md` records the author and `/estado` also reads `origin` (with optional `--fetch`).

## Requirements

The method and the v0.1 adapter do not need the same things.

<details class="deep-dive">
<summary>See method and adapter requirements</summary>

### Method

| You need | How | Why |
|---|---|---|
| **OpenSpec** | Install: [openspec.dev/docs/installation](https://openspec.dev/docs/installation) · or `npm i -g @fission-ai/openspec@latest` (Node 22.20+) | Specifications and tasks; run `openspec init` if the project does not have it yet. |
| **Git and CI** | Have already: [git-scm.com](https://git-scm.com/downloads) and your CI | Branches, commits and PRs; gates run locally and in CI. |

<a id="opencode-adapter"></a>

### OpenCode adapter v0.1

v0.1 is built and tested on **OpenCode**. It is not a dependency of the method —the contract, gates and trace are files and git— but it is a dependency of the capabilities the loop uses: subagents, per-agent permissions and resumable sessions. The adapter runs on Windows (Git Bash or WSL) and Linux; PowerShell is not supported for the gates.

| You need | How | Why |
|---|---|---|
| **OpenCode** | Install: [opencode.ai/docs](https://opencode.ai/docs/) · Windows: standalone binary | Harness: subagents, permissions and commands. |
| **Node.js 22+** | Install: [nodejs.org](https://nodejs.org/) (LTS 22) | Harness and CI only: bootstrap, `docs-sync`, `worktree-deps`, plan and tests. The generated product does not need it. |
| **Bash** | Have already: Git Bash (bundled with Git for Windows) or `wsl --install` | Agents run the gates there. |
| **OpenCode models** | Connect via `/connect` in OpenCode (e.g. **GitHub Copilot**, OpenRouter, Anthropic) and list with `opencode models` · [providers](https://opencode.ai/docs/providers) | `bootstrap.mjs` filters and validates the six model IDs against `opencode models`. |

| Harness | v0.1 status |
|---|---|
| OpenCode | supported |
| Claude Code | planned extension |
| Codex | planned extension |
| Gemini CLI | planned extension |

An adapter translates the same source into each assistant's format. None is implemented until the method is validated: maintaining two harnesses before the first one works doubles the maintenance. If an assistant has no subagents or permissions, the loop degrades to a single agent and the limit is documented.

| Role in the method | In OpenCode |
|---|---|
| Coordinator | main session · `/coordinar` |
| Implementer | `implementer` subagent · `/coordinar` |
| Reviewer | `reviewer` subagent · `/revisar` |
| Spec reviewer | `openspec-reviewer` subagent · `/openspec-review` |
| Curator | main session · `/curar` |

> `/estado` reads PR and CI with `gh`; without `gh`, those columns show `?` or `—`.

</details>

## Project fields

Bootstrap asks for those values once and writes them to `harness.config.json` and the contract. If a placeholder is left unresolved, it fails.

<details class="deep-dive">
<summary>See the fields bootstrap asks for</summary>

| Field | Example |
|---|---|
| Name and slug | `acme-notes` |
| Description and stack | internal notes; Node + TypeScript |
| Source directories | `src/` |
| Commands | build, test and format |
| Models per level | implement and review `[HARD]`, NORMAL and `[FAST]` (e.g. `github-copilot/claude-sonnet-5.5#high`, filtered and validated against `opencode models`) |
| Review copies | `.review` |
| Main branch | `main` |
| Automation (`automation`) | `openPr`, `merge`, `pauseAfterHard`, `ambiguity`, `domainCollision` in `harness.config.json` |

</details>

## What not to copy

- Another project's domain documents.
- Personal diagnostic tools.
- Credentials, domains and concrete paths.
- The decision history: each project writes its own.

## Updating the template

The site and the template are versioned separately. `data/template.json` fixes the version this website documents; `npm run check:template` fails if the published manifest and the local copy diverge.

<details class="deep-dive">
<summary>See the update process</summary>

Updating is not an automatic merge: each release is compared and ported by hand. Review `docs/harness.md` (which rule changed and why), `AGENTS.md`, the commands under `.opencode/` and the scripts; then run `docs-sync --check`, `check-secrets` and the tests. If the change touches the contract, update `template.json` and the website version too.

The detail is in the template [README](https://github.com/acandaldev/openspec-software-factory-template#actualizar-el-template).

</details>

## How to know it works

- A new document without `type` **breaks** CI.
- A task without an explicit dependency **shows** in the plan.
- A task commit without a brief **is detected** in review.
- A harness change without a record row **is reviewed by the curator**.
- A secret or real-project piece of data **must break** the build.

If none of that fails, the method is decoration, not control.
