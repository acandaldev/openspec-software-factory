# How to adopt it

> The executable template v0.1 is published: [openspec-software-factory-template](https://github.com/acandaldev/openspec-software-factory-template). This page describes how the method is adopted.

Adoption consists in creating the project from the template, configuring it with a few values and verifying it. It is not a platform install: it is a repository with rules and gates.

<a id="un-ejemplo-completo-acme-notes"></a>

> The full walkthrough, with two blocks and eleven tasks, has its own page: [Full example](ejemplo.html). This page stays focused on adoption.

<svg class="diagram" viewBox="0 20 760 90" role="img" aria-label="Six steps to set up and start the method">
  <line x1="50" y1="50" x2="710" y2="50" stroke="#22303a" stroke-width="2"/>
  <line class="draw" pathLength="1" x1="50" y1="50" x2="710" y2="50" stroke="#6ee7a8" stroke-width="2"/>

  <g class="fade" style="animation-delay:.05s">
    <circle cx="50" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="50" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">1</text>
    <text x="50" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Repo</text>
    <text x="50" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">template</text>
  </g>

  <g class="fade" style="animation-delay:.12s">
    <circle cx="182" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="182" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">2</text>
    <text x="182" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">OpenSpec</text>
    <text x="182" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">init</text>
  </g>

  <g class="fade" style="animation-delay:.19s">
    <circle cx="314" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="314" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">3</text>
    <text x="314" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Bootstrap</text>
    <text x="314" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">config</text>
  </g>

  <g class="fade" style="animation-delay:.26s">
    <circle cx="446" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="446" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">4</text>
    <text x="446" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Contract</text>
    <text x="446" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">review</text>
  </g>

  <g class="fade" style="animation-delay:.33s">
    <circle cx="578" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="578" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">5</text>
    <text x="578" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Verify</text>
    <text x="578" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">gates</text>
  </g>

  <g class="fade" style="animation-delay:.40s">
    <circle cx="710" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="710" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">6</text>
    <text x="710" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Change</text>
    <text x="710" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">propose</text>
  </g>
</svg>

<!-- TOC -->

## Minimal route

This route sets up the OpenCode adapter for v0.1. Setting up the harness takes 20–30 minutes; the first change, another 15.

1. **Create the repository** from the template.
2. **Initialize OpenSpec** if the project does not use it yet (`openspec init`).
3. **Connect your models in OpenCode**: open `opencode`, run `/connect` (e.g. **GitHub Copilot** subscription without API keys, OpenRouter or Anthropic) and check with `opencode models`.
4. **Run bootstrap**: `node bootstrap.mjs` (interactive —filters and picks from `opencode models`— or with flags).
5. **Review the contract**: `AGENTS.md`, agents and commands with no placeholders.
6. **Verify**: `docs-sync --check`, `check-secrets` and the tests.
7. **Start the method**: `/opsx-propose "<description>"` → `/implementar` → `/revisar`.

`/coordinar` and `/curar` come later; those three commands are enough to start. If you do not know what is next, `/estado` tells you: once the change is reviewed, it recommends `/coordinar <change> <block>` directly (or `/implementar` if the first task is `[HARD]`), which opens the lane automatically and retires the previous merged block; on closure, `/curar` and archiving retire the last merged lane. (`/preparar-carril` and `/cerrar-carril` remain as optional maintenance commands.) Daily operation — docs, scripts and curator — lives in [How it runs](operacion.html).

## Requirements

The method and the v0.1 adapter do not need the same things.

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
| Implementer | `implementer` subagent · `/implementar` |
| Reviewer | `reviewer` subagent · `/revisar` |
| Spec reviewer | `openspec-reviewer` subagent · `/openspec-review` |
| Curator | main session · `/curar` |

> `/estado` reads PR and CI with `gh`; without `gh`, those columns show `?` or `—`.

## Project fields

| Field | Example |
|---|---|
| Name and slug | `acme-notes` |
| Description and stack | internal notes; Node + TypeScript |
| Source directories | `src/` |
| Commands | build, test and format |
| Models per level | implement and review `[HARD]`, NORMAL and `[FAST]` (e.g. `github-copilot/claude-sonnet-5.5#high`, filtered and validated against `opencode models`) |
| Review copies | `.review` |
| Main branch | `main` |

Bootstrap asks for those values once and writes them to `harness.config.json` and the contract. If a placeholder is left unresolved, it fails.

## What not to copy

- Another project's domain documents.
- Personal diagnostic tools.
- Credentials, domains and concrete paths.
- The decision history: each project writes its own.

## How to know it works

- A new document without `type` **breaks** CI.
- A task without an explicit dependency **shows** in the plan.
- A task commit without a brief **is detected** in review.
- A harness change without a record row **is reviewed by the curator**.
- A secret or real-project piece of data **must break** the build.

If none of that fails, the method is decoration, not control.
