<p class="hero-badge"><a href="{{repo}}"><span class="dot"></span> Template v0.1 · OpenCode</a></p>

# From specification to reviewed PR, without losing control

[OpenSpec](https://github.com/Fission-AI/OpenSpec) defines **what** must be true. **OpenSpec Software Factory** adds the production system: it reviews the plan before writing code, runs each block in an isolated branch with subagents, and passes an independent review with tests before opening the PR.

<div class="story">
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/></svg>
    <span class="story-label">Spec</span>
    <strong>Reviewed plan before code</strong>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>
    <span class="story-label">Block</span>
    <strong>Isolated branch, brief and gates</strong>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>
    <span class="story-label">Review</span>
    <strong>Another model audits and logs</strong>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/><path d="M11 6h9M11 12h9M11 18h9"/></svg>
    <span class="story-label">Green PR</span>
    <strong>Ready to merge into main</strong>
  </div>
  <p class="story-loop"><span aria-hidden="true">↺</span> When closing a change, <code>/curar</code> turns real failures into rules.</p>
</div>

## Why it works

- **The coder never grades their own homework.** One subagent implements in an isolated branch and a different model reviews against the spec, tests and mutation before the PR.
- **Autonomy under your rules.** Five switches in `harness.config.json` decide when the agent proceeds alone and when it asks (opening PRs, merging, pausing after hard tasks or stopping collisions).
- **Zero-token GPS.** `/estado` reads git and your plan and tells you where you are and the exact next command.

<p class="section-kicker">Start here</p>
<p class="section-title">The full flow in 5 commands</p>

1. **Create your repo** from [the GitHub template]({{repo}}) (or copy it into an existing project).
2. **Initialize and configure** in 5 minutes: `openspec init` and `node bootstrap.mjs`.
3. **Run your first change** in OpenCode:

```bash
# 1. Define what to build and generate the plan
/opsx-propose "notes with tags"

# 2. Validate spec and tasks before writing code
/openspec-review notes

# 3. Run the entire block (creates branch, implements, reviews and prepares PR)
/coordinar notes 1

# 4. Review and merge the PR on GitHub

# 5. Close the change and learn from what happened
/curar notes
/opsx-archive notes
```

<p class="actions"><a class="cta" href="ejemplo.html">See 5-min example</a><a class="cta ghost" href="adopcion.html">Get started</a><a class="cta ghost" href="metodo.html">How it works</a></p>
<p class="actions-note">Lost halfway? Run <a href="faq.html#how-to-read-estado"><code>/estado</code></a> at any time and it will tell you what comes next.</p>
