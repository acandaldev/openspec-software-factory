# Cómo empezar

> El template ejecutable **v0.1** está publicado en [openspec-software-factory-template]({{repo}}). No instala ninguna plataforma: es un repositorio con reglas, subagentes y scripts en git.

<!-- TOC -->

## ¿Es para mí?

<div class="fit-grid">
  <div class="fit-card yes" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg> Sí, si…</p>
    <ul>
      <li>mantienes un producto con cambios recurrentes y tests (o quieres montarlos);</li>
      <li>usas agentes para programar y quieres control real sobre qué tocan y qué modelo usan;</li>
      <li>quieres PRs pequeñas, trazables y revisadas antes de llegar a <code>main</code>.</li>
    </ul>
  </div>
  <div class="fit-card no" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg> No, si…</p>
    <ul>
      <li>es un script de una tarde o un prototipo desechable sin specs;</li>
      <li>no vas a pasar tests ni revisar las PRs;</li>
      <li>buscas un agente que escriba solo sin contrato ni límites.</li>
    </ul>
  </div>
</div>

> ¿Dudas? Mira el [ejemplo completo en 5 minutos](ejemplo.html) y decide después.

## Puesta en marcha (15 minutos)

<svg class="diagram" viewBox="0 20 760 90" role="img" aria-label="Cuatro pasos para montar y estrenar el método">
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
    <text x="475" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Verificar gates</text>
  </g>
  <g style="animation-delay:.35s">
    <circle cx="665" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="665" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">4</text>
    <text x="665" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Primer cambio</text>
  </g>
</svg>

1. **Crea el repositorio** desde [el template]({{repo}}) y ejecuta `openspec init` si el proyecto aún no usa OpenSpec.
2. **Conecta tus modelos y ejecuta el configurador**: abre OpenCode, conecta tu proveedor (`/connect`, p. ej. GitHub Copilot, OpenRouter o Anthropic) y lanza:

```bash
node bootstrap.mjs
```

El asistente te pregunta nombre, stack, comandos de build/test/formato y los modelos por nivel (validándolos contra `opencode models`). Genera `harness.config.json` y limpia los placeholders.

3. **Comprueba que todo está en verde**:

```bash
node scripts/docs-sync.mjs --check
node scripts/check-secrets.mjs
npm test
```

4. **Lanza tu primer cambio** en OpenCode: `/opsx-propose "<idea>"` → `/openspec-review <cambio>` → `/coordinar <cambio> 1`.

## Elige tu nivel de autonomía

En `harness.config.json` tienes cinco interruptores bajo `automation`. Por defecto vienen en modo prudente; puedes abrirlos cuando confíes en tus tests:

| Interruptor | Prudente (por defecto) | Autónomo | Qué controla |
|---|---|---|---|
| `openPr` | `"ask"` | `"auto"` | Preguntar o abrir la PR automáticamente al cerrar el bloque. |
| `merge` | `"ask"` | `"auto"` | Preguntar antes de mergear la PR (recomendado mantener en `"ask"`). |
| `pauseAfterHard` | `true` | `false` | Pausar tras cada tarea `[HARD]` revisada o seguir con el bloque. |
| `ambiguity` | `"fail"` | `"ask"` | Frenar o preguntar ante una orden ambigua. |
| `domainCollision` | `"stop"` | `"warn"` | Bloquear o solo avisar si otro carril abierto toca el mismo dominio. |

`openPr: "auto"` y `merge: "auto"` mantienen por seguridad la confirmación de shell (`ask`) de `opencode.jsonc` para `gh pr create*` y `gh pr merge*`, salvo que cambies ese permiso explícitamente.

## Trabajo en equipo (2–4 personas)

Pensado para equipos pequeños sin infraestructura extra:

- **Un dueño por bloque.** Cada bloque corre en su propia rama y worktree; cambios independientes avanzan en paralelo y se integran por PR.
- **Sin pisarse.** Cada bloque declara qué áreas toca (`> Dominios:`). Al abrir un carril nuevo, el script detecta colisiones contra carriles abiertos en local y en `origin`.
- **Sin conflictos en índices compartidos.** `docs/index.md` y `MEMORY.md` solo se actualizan en `main` al cerrar el cambio, nunca dentro de las ramas de trabajo.

## Requisitos

<details class="deep-dive">
<summary>Ver requisitos técnicos de la v0.1 (OpenCode)</summary>

| Necesitas | Para qué |
|---|---|
| **OpenSpec** (`npm i -g @fission-ai/openspec@latest`) | Especificaciones, validación y archivo de cambios. |
| **OpenCode** ([opencode.ai/docs](https://opencode.ai/docs/)) | Adaptador de la v0.1: subagentes, permisos y comandos. |
| **Node.js 22+** | Scripts del harness (`bootstrap`, `docs-sync`, `worktree-deps`, tests). El producto no lo necesita. |
| **Git + Bash** (Git Bash o WSL en Windows) | Ramas, worktrees y gates encadenados. |
| **GitHub CLI (`gh`)** *(opcional)* | Permite a `/estado` mostrar PR y estado de CI. Sin `gh`, esas columnas muestran `?` o `—`. |

<a id="adaptador-opencode"></a>

El método (specs, contrato, gates, traza y curador) es portable; solo `.opencode/` y `opencode.jsonc` dependen de OpenCode. La configuración avanzada y el proceso de actualización viven en el [README del template]({{repo}}#readme) y en la [Referencia técnica]({{repo}}/blob/main/docs/referencia-tecnica.md).

</details>
