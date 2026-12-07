# Cómo se adopta

> El template ejecutable v0.1 ya está publicado: [openspec-software-factory-template](https://github.com/acandaldev/openspec-software-factory-template). Esta página describe cómo se adopta el método.

La adopción consiste en crear el proyecto desde el template, configurarlo con unos pocos datos y verificarlo. No es una instalación de plataforma: es un repositorio con reglas y gates.

<!-- TOC -->

## ¿Es para mí?

El método no es un atajo para escribir más rápido: es una forma de ejecutar especificaciones con evidencia. Merece la pena si el trabajo es recurrente y hay alguien dispuesto a revisar.

<div class="fit-grid">
  <div class="fit-card yes" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg> Sí, si…</p>
    <ul>
      <li>tienes cambios recurrentes y un contrato que mantener, no un script de una tarde;</li>
      <li>usas agentes para implementar y quieres saber qué hicieron, con qué modelo y a qué coste;</li>
      <li>tienes CI y tests, o estás dispuesto a montarlos;</li>
      <li>hay una persona que revisa de verdad y puede parar una PR;</li>
      <li>necesitas traza: qué se decidió, qué se rompió y por qué.</li>
    </ul>
  </div>
  <div class="fit-card no" data-reveal>
    <p class="fit-label"><svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg> No, si…</p>
    <ul>
      <li>el trabajo es un script de una tarde o un prototipo sin specs;</li>
      <li>no hay tests ni CI y no vas a invertir en ellos;</li>
      <li>nadie va a revisar: el método sin gate es decoración;</li>
      <li>buscas que un agente escriba solo y sin contrato;</li>
      <li>no puedes mantener el harness: las reglas y los scripts también se pudren.</li>
    </ul>
  </div>
</div>

> Si dudas, mira el [ejemplo rápido](ejemplo.html#ejemplo-rapido-5-minutos) y decide después. Montar el harness no es irreversible; usarlo sin disciplina, sí es caro.

Si un término no te cuadra, el [glosario](metodo.html#glosario) lo define en una línea.

## Cuánto cuesta

<div class="cost-grid">
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
    <strong>Tiempo</strong>
    <p>15–30 minutos para montar el harness y 15 para el primer cambio; el resto depende del producto.</p>
  </div>
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>
    <strong>Tokens</strong>
    <p>Cada tarea pasa por implementer y reviewer; el coste crece con el número de tareas, no con el tamaño del repositorio.</p>
  </div>
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>
    <strong>Disciplina</strong>
    <p>Revisión obligatoria, mutaciones, gates y un dueño por bloque. Si no vas a respetarlos, no lo adoptes.</p>
  </div>
  <div class="cost-card" data-reveal>
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg>
    <strong>Mantenimiento</strong>
    <p>El harness se actualiza a mano en cada release; el curador propone reglas y el humano aprueba.</p>
  </div>
</div>

## Ruta mínima

Esta ruta monta el adaptador OpenCode de la v0.1; los detalles de instalación están en [Requisitos](#requisitos). Montar el harness lleva 15–30 minutos; el primer cambio, otros 15.

<svg class="diagram" viewBox="0 20 760 90" role="img" aria-label="Seis pasos para montar y estrenar el método">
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
    <text x="446" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Contrato</text>
    <text x="446" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">revisar</text>
  </g>

  <g style="animation-delay:.33s">
    <circle cx="578" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="578" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">5</text>
    <text x="578" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Verificar</text>
    <text x="578" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">gates</text>
  </g>

  <g style="animation-delay:.40s">
    <circle cx="710" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="710" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">6</text>
    <text x="710" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Cambio</text>
    <text x="710" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">estrenar</text>
  </g>
</svg>

1. **Crea el repositorio** desde el template.
2. **Inicializa OpenSpec** si el proyecto aún no lo tiene (`openspec init`).
3. **Conecta tus modelos en OpenCode**: abre `opencode`, ejecuta `/connect` (p. ej. suscripción de **GitHub Copilot** sin API keys, OpenRouter o Anthropic) y verifica con `opencode models`.
4. **Ejecuta el bootstrap**: `node bootstrap.mjs` (interactivo —filtra y elige desde `opencode models`— o con flags).
5. **Revisa el contrato**: `AGENTS.md`, agentes y comandos sin placeholders.
6. **Verifica**: `docs-sync --check`, `check-secrets` y los tests. El archivo de un cambio no se cierra hasta que `docs-sync --check` pase; actualiza el índice general y la memoria si el proyecto los tiene.
7. **Estrena el método**: `/opsx-propose "<descripción>"` → `/coordinar <cambio> <tarea>` → `/revisar`.

El bloque completo y `/curar` llegan después; para empezar basta con proponer, coordinar una tarea y revisarla. Si no sabes qué toca, `/estado` te lo dice: cuando el cambio está revisado, recomienda directamente `/coordinar <cambio> <bloque>` (o `/coordinar <cambio> <tarea>` si empieza por `[HARD]`), que abre el carril automáticamente y retira el del bloque anterior ya mergeado; al terminar, `/curar` y el archivo retiran el último carril mergeado. (Para mantenimiento manual sigue disponible `node scripts/worktree-deps.mjs open|close`.) La operación continua —documentos, scripts y curador— está en [Cómo se opera](operacion.html). Si quieres saber qué añade a OpenSpec, [ver la comparación](metodo.html#comparativa-contenido).

## Varios usuarios

El template es team-ready por convención, no por infraestructura (pensado para 2–4 personas):

- **Un dueño por bloque.** Dos sesiones no trabajan a la vez sobre la misma tarea, rama o worktree; cada carril y su PR tienen un único dueño.
- **Cambios independientes en paralelo.** Cada cambio tiene su carril y su PR; los bloques de un mismo cambio se integran en serie, uno por PR, saliendo de `main` con el anterior mergeado.
- **Colisión de `Dominios` verificada en script.** Cada bloque declara `> Entrega: … · Dominios: …`; `worktree-deps open` los cruza contra los carriles sin mergear (locales y en `origin`) y para o avisa según `automation.domainCollision` en `harness.config.json` (junto con `openPr`, `merge`, `pauseAfterHard` y `ambiguity`).
- **Sin claims ni merge queue.** La rama remota y la PR abierta son la única señal compartida; `worktree-deps open` falla si la rama ya existe en `origin`, y si dos clones abren el mismo bloque, el segundo lo descubre al empujar.
- **Ficheros compartidos y visibilidad.** `docs/index.md` y `MEMORY.md` solo se escriben en `main`, automáticamente al cerrar/archivar el cambio (`/curar` y `/opsx-archive`); en carriles y en `--check` solo emiten aviso. `comandos.md` registra el autor y `/estado` lee también `origin` (con `--fetch` opcional).

## Requisitos

El método y el adaptador de la v0.1 no piden lo mismo.

<details class="deep-dive">
<summary>Ver requisitos de método y adaptador</summary>

### Método

| Necesitas | Cómo | Para qué |
|---|---|---|
| **OpenSpec** | Instalar: [openspec.dev/docs/installation](https://openspec.dev/docs/installation) · o `npm i -g @fission-ai/openspec@latest` (Node 22.20+) | Especificaciones y tareas; ejecuta `openspec init` si el proyecto aún no lo tiene. |
| **Git y CI** | Tener ya: [git-scm.com](https://git-scm.com/downloads) y tu CI | Ramas, commits y PR; los gates se ejecutan en local y en CI. |

<a id="adaptador-opencode"></a>

### Adaptador OpenCode v0.1

La v0.1 se construye y se prueba sobre **OpenCode**. No es una dependencia del método —el contrato, los gates y la traza son ficheros y git—, pero sí de las capacidades que el bucle usa: subagentes, permisos por agente y sesiones reanudables. El adaptador funciona en Windows (Git Bash o WSL) y Linux; PowerShell no está soportado para los gates.

| Necesitas | Cómo | Para qué |
|---|---|---|
| **OpenCode** | Instalar: [opencode.ai/docs](https://opencode.ai/docs/) · Windows: binario standalone | Harness: subagentes, permisos y comandos. |
| **Node.js 22+** | Instalar: [nodejs.org](https://nodejs.org/) (LTS 22) | Solo el harness y el CI: bootstrap, `docs-sync`, `worktree-deps`, plan y tests. El producto generado no lo necesita. |
| **Bash** | Tener ya: Git Bash (incluido en Git for Windows) o `wsl --install` | Los agentes ejecutan ahí los gates. |
| **Modelos de OpenCode** | Conectar con `/connect` en OpenCode (p. ej. **GitHub Copilot**, OpenRouter, Anthropic) y listar con `opencode models` · [providers](https://opencode.ai/docs/providers) | `bootstrap.mjs` filtra y valida los seis IDs contra `opencode models`. |

| Harness | Estado en la v0.1 |
|---|---|
| OpenCode | soportado |
| Claude Code | extensión prevista |
| Codex | extensión prevista |
| Gemini CLI | extensión prevista |

Un adaptador traduce la misma fuente al formato de cada asistente. No se implementa ninguno hasta validar el método: mantener dos harness antes de que el primero funcione duplica el mantenimiento. Si un asistente no tiene subagentes o permisos, el bucle se degrada a un agente único y el límite se documenta.

| Rol del método | En OpenCode |
|---|---|
| Coordinador | sesión principal · `/coordinar` |
| Implementador | subagente `implementer` · `/coordinar` |
| Revisor | subagente `reviewer` · `/revisar` |
| Revisor de specs | subagente `openspec-reviewer` · `/openspec-review` |
| Curador | sesión principal · `/curar` |

> `/estado` lee PR y CI con `gh`; sin `gh`, esas columnas muestran `?` o `—`.

</details>

## Los campos del proyecto

El bootstrap pide esos datos una sola vez y los escribe en `harness.config.json` y en el contrato. Si queda un placeholder sin resolver, falla.

<details class="deep-dive">
<summary>Ver los campos que pide el bootstrap</summary>

| Campo | Ejemplo |
|---|---|
| Nombre y slug | `acme-notes` |
| Descripción y stack | notas internas; Node + TypeScript |
| Directorios de código | `src/` |
| Comandos | build, test y formato |
| Modelos por nivel | implementar y revisar `[HARD]`, NORMAL y `[FAST]` (ej. `github-copilot/claude-sonnet-5.5#high`, filtrados y validados contra `opencode models`) |
| Copias de revisión | `.review` |
| Rama principal | `main` |
| Automatización (`automation`) | `openPr`, `merge`, `pauseAfterHard`, `ambiguity`, `domainCollision` en `harness.config.json` |

</details>

## Qué no copiar

- Los documentos de dominio de otro proyecto.
- Las herramientas de diagnóstico personal.
- Las credenciales, los dominios y las rutas concretas.
- La historia de decisiones: cada proyecto escribe la suya.

## Actualizar el template

El sitio y el template se versionan por separado. `data/template.json` fija la versión que documenta esta web; `npm run check:template` falla si el manifiesto publicado y la copia local no coinciden.

<details class="deep-dive">
<summary>Ver el proceso de actualización</summary>

Actualizar no es un merge automático: cada release se compara y se porta a mano. Revisa `docs/harness.md` (qué regla cambió y por qué), `AGENTS.md`, los comandos de `.opencode/` y los scripts; después ejecuta `docs-sync --check`, `check-secrets` y los tests. Si el cambio toca el contrato, actualiza también `template.json` y la versión de la web.

El detalle está en el [README del template](https://github.com/acandaldev/openspec-software-factory-template#actualizar-el-template).

</details>

## Cómo saber que está bien

- Un documento nuevo sin `type` **rompe** el CI.
- Una tarea sin dependencia explícita **se ve** en el plan.
- Un commit de tarea sin brief **se detecta** en la revisión.
- Un cambio de harness sin fila en el registro **se revisa en el curador**.
- Un secreto o un dato del proyecto real **debe romper** el build.

Si nada de eso falla, el método está decorando, no controlando.
