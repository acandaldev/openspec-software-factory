# Cómo se adopta

> El template ejecutable v0.1 ya está publicado: [openspec-software-factory-template](https://github.com/acandaldev/openspec-software-factory-template). Esta página describe cómo se adopta el método.

La adopción consiste en crear el proyecto desde el template, configurarlo con unos pocos datos y verificarlo. No es una instalación de plataforma: es un repositorio con reglas y gates.

<!-- TOC -->

## ¿Es para mí?

El método no es un atajo para escribir más rápido: es una forma de ejecutar especificaciones con evidencia. Merece la pena si el trabajo es recurrente y hay alguien dispuesto a revisar.

**Sí, si…**

- tienes cambios recurrentes y un contrato que mantener, no un script de una tarde;
- usas agentes para implementar y quieres saber qué hicieron, con qué modelo y a qué coste;
- tienes CI y tests, o estás dispuesto a montarlos;
- hay una persona que revisa de verdad y puede parar una PR;
- necesitas traza: qué se decidió, qué se rompió y por qué.

**No, si…**

- el trabajo es un script de una tarde o un prototipo sin specs;
- no hay tests ni CI y no vas a invertir en ellos;
- nadie va a revisar: el método sin gate es decoración;
- buscas que un agente escriba solo y sin contrato;
- no puedes mantener el harness: las reglas y los scripts también se pudren.

> Si dudas, mira el [ejemplo rápido](ejemplo.html#ejemplo-rapido-5-minutos) y decide después. Montar el harness no es irreversible; usarlo sin disciplina, sí es caro.

Si un término no te cuadra, el [glosario](metodo.html#glosario) lo define en una línea.

## Cuánto cuesta

| Coste | Qué significa |
|---|---|
| **Tiempo** | 15–30 minutos para montar el harness y 15 para el primer cambio; el resto depende del producto. |
| **Tokens** | Cada tarea pasa por implementer y reviewer; el coste crece con el número de tareas, no con el tamaño del repositorio. |
| **Disciplina** | Revisión obligatoria, mutaciones, gates y un dueño por bloque. Si no vas a respetarlos, no lo adoptes. |
| **Mantenimiento** | El harness se actualiza a mano en cada release; el curador propone reglas y el humano aprueba. |

## Ruta mínima

Esta ruta monta el adaptador OpenCode de la v0.1; los detalles de instalación están en [Requisitos](#requisitos). Montar el harness lleva 15–30 minutos; el primer cambio, otros 15.

<svg class="diagram" viewBox="0 20 760 90" role="img" aria-label="Seis pasos para montar y estrenar el método">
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
    <text x="446" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Contrato</text>
    <text x="446" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">revisar</text>
  </g>

  <g class="fade" style="animation-delay:.33s">
    <circle cx="578" cy="50" r="14" fill="#131a21" stroke="#6ee7a8" stroke-width="2"/>
    <text x="578" y="55" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12" font-weight="600">5</text>
    <text x="578" y="86" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="12">Verificar</text>
    <text x="578" y="102" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="10">gates</text>
  </g>

  <g class="fade" style="animation-delay:.40s">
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
6. **Verifica**: `docs-sync --check`, `check-secrets` y los tests.
7. **Estrena el método**: `/opsx-propose "<descripción>"` → `/implementar` → `/revisar`.

`/coordinar` y `/curar` llegan después; para empezar bastan esos tres comandos. Si no sabes qué toca, `/estado` te lo dice: cuando el cambio está revisado, recomienda directamente `/coordinar <cambio> <bloque>` (o `/implementar` si empieza por `[HARD]`), que abre el carril automáticamente y retira el del bloque anterior ya mergeado; al terminar, `/curar` y el archivo retiran el último carril mergeado. (`/preparar-carril` y `/cerrar-carril` quedan como comandos opcionales de mantenimiento.) La operación continua —documentos, scripts y curador— está en [Cómo se opera](operacion.html). Si quieres saber qué añade a OpenSpec, [ver la comparación](metodo.html#que-anade-la-fabrica-a-openspec).

## Varios usuarios

El template es team-ready por convención, no por infraestructura:

- **Un dueño por bloque.** El carril y la PR tienen un responsable; dos personas no comparten el mismo worktree.
- **Cambios independientes en paralelo.** Cada cambio tiene su carril y su PR; los bloques de un mismo cambio se integran en serie, uno por PR.
- **Colisión declarada, no adivinada.** Cada bloque declara `> Entrega: … · Dominios: …`; el coordinador comprueba el dominio antes de abrir el carril.
- **Sin claims ni merge queue.** La coordinación es el plan, el carril y la PR; no hay un servidor que reparta trabajo.
- **Mismo bloque, mismo carril.** Si dos personas trabajan en el mismo bloque, se reparten tareas o se serializa; no se abren dos carriles para el mismo bloque.

## Requisitos

El método y el adaptador de la v0.1 no piden lo mismo.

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
| Implementador | subagente `implementer` · `/implementar` |
| Revisor | subagente `reviewer` · `/revisar` |
| Revisor de specs | subagente `openspec-reviewer` · `/openspec-review` |
| Curador | sesión principal · `/curar` |

> `/estado` lee PR y CI con `gh`; sin `gh`, esas columnas muestran `?` o `—`.

## Los campos del proyecto

| Campo | Ejemplo |
|---|---|
| Nombre y slug | `acme-notes` |
| Descripción y stack | notas internas; Node + TypeScript |
| Directorios de código | `src/` |
| Comandos | build, test y formato |
| Modelos por nivel | implementar y revisar `[HARD]`, NORMAL y `[FAST]` (ej. `github-copilot/claude-sonnet-5.5#high`, filtrados y validados contra `opencode models`) |
| Copias de revisión | `.review` |
| Rama principal | `main` |

El bootstrap pide esos datos una sola vez y los escribe en `harness.config.json` y en el contrato. Si queda un placeholder sin resolver, falla.

## Qué no copiar

- Los documentos de dominio de otro proyecto.
- Las herramientas de diagnóstico personal.
- Las credenciales, los dominios y las rutas concretas.
- La historia de decisiones: cada proyecto escribe la suya.

## Actualizar el template

El sitio y el template se versionan por separado. `data/template.json` fija la versión que documenta esta web; `npm run check:template` falla si el manifiesto publicado y la copia local no coinciden.

Actualizar no es un merge automático: cada release se compara y se porta a mano. Revisa `docs/harness.md` (qué regla cambió y por qué), `AGENTS.md`, los comandos de `.opencode/` y los scripts; después ejecuta `docs-sync --check`, `check-secrets` y los tests. Si el cambio toca el contrato, actualiza también `template.json` y la versión de la web.

El detalle está en el [README del template](https://github.com/acandaldev/openspec-software-factory-template#actualizar-el-template).

## Cómo saber que está bien

- Un documento nuevo sin `type` **rompe** el CI.
- Una tarea sin dependencia explícita **se ve** en el plan.
- Un commit de tarea sin brief **se detecta** en la revisión.
- Un cambio de harness sin fila en el registro **se revisa en el curador**.
- Un secreto o un dato del proyecto real **debe romper** el build.

Si nada de eso falla, el método está decorando, no controlando.
