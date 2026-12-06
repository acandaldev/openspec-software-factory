# Quién hace qué

<details class="deep-dive">
<summary>Ver los agentes</summary>


El método separa cinco responsabilidades que un agente único mezcla: coordinar, implementar, revisar código, revisar especificaciones y curar el harness. Las tres primeras forman el bucle de tarea; las otras dos se ejecutan fuera de él. Cada una tiene su contexto, su modelo y sus límites.

> El **coordinador** y el **curador** son **sesión principal**, no subagentes: son los únicos que pueden pedir permisos y hablar con el usuario. Los subagentes son `implementer`, `reviewer` y `openspec-reviewer`.

Los nombres `implementer`, `reviewer` y `openspec-reviewer`, y los comandos `/coordinar` y `/revisar`, son los del **adaptador OpenCode de la v0.1**. Los roles —coordinar, implementar, revisar y curar— son del método; otro harness tendría que traducir nombres y comandos. [Ver adaptador](adopcion.html#adaptador-opencode).

<svg class="diagram" viewBox="0 0 760 330" role="img" aria-label="Secuencia: coordinador, implementer, gates y reviewer">
  <defs>
    <marker id="a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6ee7a8"/>
    </marker>
  </defs>
  <rect x="18" y="30" width="150" height="70" rx="12" fill="#131a21" stroke="#22303a"/>
  <text x="93" y="60" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">Coordinador</text>
  <text x="93" y="80" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">brief · orden · gates</text>

  <rect x="208" y="30" width="150" height="70" rx="12" fill="#131a21" stroke="#22303a"/>
  <text x="283" y="60" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">Implementer</text>
  <text x="283" y="80" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">código · tests · commit</text>

  <rect x="398" y="30" width="150" height="70" rx="12" fill="#131a21" stroke="#22303a"/>
  <text x="473" y="60" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">Gates</text>
  <text x="473" y="80" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">build · test · formato</text>

  <rect x="588" y="30" width="150" height="70" rx="12" fill="#131a21" stroke="#22303a"/>
  <text x="663" y="60" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">Reviewer</text>
  <text x="663" y="80" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">evidencia · veredicto</text>

  <line class="draw" pathLength="1" x1="170" y1="65" x2="204" y2="65" stroke="#6ee7a8" stroke-width="2" marker-end="url(#a2)"/>
  <line class="draw" pathLength="1" x1="360" y1="65" x2="394" y2="65" stroke="#6ee7a8" stroke-width="2" marker-end="url(#a2)"/>
  <line class="draw" pathLength="1" x1="550" y1="65" x2="584" y2="65" stroke="#6ee7a8" stroke-width="2" marker-end="url(#a2)"/>

  <path d="M 663 104 C 663 160, 283 160, 283 104" fill="none" stroke="#f0b429" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#a2)"/>
  <text x="473" y="180" text-anchor="middle" fill="#f0b429" font-family="system-ui" font-size="12">si hay cambios, el delta vuelve al mismo implementer</text>

  <rect x="18" y="220" width="720" height="80" rx="12" fill="#10161c" stroke="#22303a"/>
  <text x="40" y="250" fill="#93a4b3" font-family="system-ui" font-size="12">Regla</text>
  <text x="40" y="272" fill="#e6edf3" font-family="system-ui" font-size="13">el coordinador no implementa ni revisa; el reviewer no escribe código de producción</text>
  <path id="task-flow" d="M 93 105 L 283 105 L 473 105 L 663 105 C 663 160, 283 160, 283 104" fill="none" stroke="none" aria-hidden="true"/>
  <circle id="task-dot" r="4" fill="#6ee7a8" opacity="0" aria-hidden="true"/>
</svg>

> El reviewer de specs y el curador no aparecen en el flujo de tarea: el primero se usa antes de codificar o cuando cambia una especificación; el segundo, al cerrar el cambio; `--semana` es opcional.

## Coordinador

Al planificar con `/opsx-propose`, antes de escribir `specs/` y `tasks.md`, barre 5 ejes funcionales (exclusiones, bordes/permisos, idempotencia/concurrencia, fallos externos y ciclo de vida/borrado) con un máximo de 5 preguntas cerradas si hay ambigüedad real; y si `design.md` exige una decisión estructural no fijada por el repositorio (concurrencia, persistencia, colas, dependencias nuevas o fronteras entre módulos), presenta 2–3 opciones con sus *trade-offs* y espera elección humana antes de generar los artefactos. Durante la ejecución lee el plan, elige la tarea lista y **transcribe** el brief cerrado desde `tasks.md`: cambio, tareas, bloque, nivel, capa `Brief-Test`, modelo, criterio de aceptación y ficheros esperados. No decide el nivel ni el bloque. Lanza al implementer, verifica los gates y, al cerrar el bloque, empuja la rama y espera el CI. No toca el código.

## Implementer

Trabaja en el worktree del bloque. Implementa, escribe el test, ejecuta los gates y aplica las mutaciones de tarea que fija el nivel —solo si hay lógica de producción— y las revierte; la mutación manual del bloque la ejecuta el reviewer. Commitea cuando todo está en verde. Marca la tarea y deja la traza con agente, coste y resultado. No empuja, no decide el nivel ni el plan, y tiene bloqueada la edición de contratos del harness (`AGENTS.md`, `**/AGENTS.md`, `.opencode/**`, `.agents/**` y `harness.config.json`; en la sesión principal `opencode.jsonc` exige confirmación interactiva `ask`).

## Reviewer

Revisa el rango de commits, no el árbol sin commitear. Lee los requisitos, comprueba la evidencia, ejecuta los gates mínimos sin duplicar el build y, solo si hay lógica de producción, ejecuta la mutación del bloque o verifica las de `[HARD]` en una copia congelada. Emite un veredicto (y marca `CRITICAL` cualquier edición no autorizada de `AGENTS.md` o `.opencode/**` en una rama de bloque). No escribe código de producción.

Su informe incluye una matriz **escenario → evidencia → estado**: cada escenario del alcance debe tener test (en la capa `unit`/`integration`/`e2e` fijada en el plan, sin rebajarla a un mock blando), mutación o evidencia manual. Si el alcance incluye `e2e`, el brief declara si el spec necesita API/BD de pruebas y el coordinador la mantiene viva hasta cerrar la revisión; si no está viva, el escenario queda NO VERIFICADO y no se aprueba. Si el escenario o su requisito exige entregar, enviar o notificar, un test que solo comprueba el encolado no cuenta: la evidencia debe llegar al borde de entrega. Todo punto de integración nuevo se valida con una mutación de omisión: se quita el cableado y se exige un test rojo. Un registro nuevo en el contenedor DI/IoC se muta quitando su línea del arranque, y el rojo tiene que venir de un test que resuelva el consumidor desde el contenedor real, no de un arnés que registre las dependencias a mano.

## Reviewer de specs

Revisa la coherencia entre proposal, specs, design y tasks, y contrasta el plan contra el **código existente** en el repositorio antes de programar: detecta puntos de llamada olvidados, tareas que colisionan sobre el mismo fichero o supuestos falsos sobre el comportamiento actual. No toca código ni tests: su salida es un veredicto sobre el contrato. Se usa antes de codificar o cuando cambia una especificación.

Su informe incluye la matriz **escenario → tarea**: un escenario sin tarea ni cobertura delegada citada (cambio, tarea y dueño) es `CRITICAL`. El `SHALL`/`MUST` manda sobre el escenario: si exige entregar, enviar o notificar y ningún escenario lo refleja, también es `CRITICAL`. Audita además que la capa `(test: unit|integration|e2e|none)` de cada tarea encaje con el riesgo real del escenario antes de aprobar el plan. Al cerrar en `APROBADO` en la rama principal, el coordinador commitea automáticamente solo `openspec/changes/<cambio>/` sin empujar ni preguntar (el push ocurre al abrir el carril con `/coordinar`).

## Los tres momentos

| Momento | Comando | Pregunta | Salida |
|---|---|---|---|
| Antes de codificar o cambio de spec | `/openspec-review` | ¿El contrato es coherente? | Veredicto con contadores, matriz escenario → tarea y tabla de hallazgos con disposición |
| Tarea o bloque | `/revisar` | ¿La implementación cumple el contrato? | Veredicto y matriz escenario → evidencia |
| Cierre de cambio; `--semana` opcional | `/curar` | ¿Qué regla del harness debe cambiar? | 0–3 propuestas para `docs/harness.md` |

## Curador

No es un subagente: lo ejecuta la sesión principal con `/curar`. Convierte la traza de un cambio, o de los últimos 7 días con `--semana`, en 0–3 propuestas para `docs/harness.md`. No revisa código, no cambia reglas sin aprobación y no se ejecuta por tarea ni por bloque. Cadencia: al cerrar el cambio; `--semana` es opcional.

## Quién asigna el nivel y el bloque

El **bloque** es el encabezado `## N.` de `tasks.md`; el **nivel** es la etiqueta de cada tarea. Ambos se escriben al planificar, normalmente con `/opsx-propose` y revisión humana, no al coordinar.

El coordinador lee el bloque que se le pide y copia el nivel de la tarea en el brief; no los inventa. Si falta la etiqueta, la tarea se trata como `NORMAL`. Si una tarea es demasiado grande, se parte antes de empezar y lo aprueba el usuario. Un bloque es una fase entregable: su rama y su PR.

<details class="deep-dive">
<summary>Modelos y permisos</summary>

## Modelos por nivel

El nivel de la tarea decide el modelo y el tamaño del lote. No se mezclan niveles: el modelo lo fija el más alto. La tabla canónica —cuándo aplica, ejecución, revisión y modelo— vive en [Nivel y revisión](#nivel-y-revision).

## Permisos

Un subagente no puede aprobar una confirmación: no hay usuario en su sesión. Por eso se define por adelantado qué puede ejecutar y qué no. Lo irreversible se deniega; lo rutinario se permite; lo dudoso se pregunta al humano en el coordinador.

</details>


</details>