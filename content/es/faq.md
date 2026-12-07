# Preguntas frecuentes

Si no sabes qué comando toca, ejecuta `/estado`: lanza `docs-sync --estado` y devuelve una tabla fija por cambio, la secuencia de comandos del cambio y el siguiente comando. El histórico de cada cambio está en `openspec/changes/<cambio>/comandos.md`: qué se propuso, qué se ejecutó, qué se bloqueó y qué se omitió.

## ¿Qué comando uso?

<details class="deep-dive" open>
<summary>Ver tabla de comandos y ámbitos</summary>


| Si quieres… | Comando | Quién lo ejecuta |
|---|---|---|
| Crear el cambio y sus artefactos | `/opsx-propose` | sesión principal |
| Saber qué toca ahora | `/estado` | sesión principal |
| Revisar el contrato antes de codificar (y si cambian los artefactos) | `/openspec-review` | `openspec-reviewer` |
| Implementar una tarea suelta (sin lote; luego `/revisar`) | `/coordinar <cambio> <tarea>` | sesión principal → `implementer` |
| Revisar código y tests | `/revisar` | `reviewer` |
| Encadenar las tareas y lotes de un bloque (y gestionar su carril) | `/coordinar <cambio> <bloque>` | sesión principal |
| Mejorar el harness con la traza del cambio | `/curar` | sesión principal |
| Cerrar el cambio | `/curar` → `/opsx-sync` → `/opsx-archive` | sesión principal |

`/opsx-verify` es opcional y advisory; no forma parte de la secuencia estándar.

Los comandos no compiten: cada uno tiene un ámbito distinto.

| Ámbito | Comandos | Qué deciden |
|---|---|---|
| Cambio | `/opsx-propose`, `/openspec-review` | qué se construye y si el contrato es coherente |
| Bloque | `/coordinar <cambio> <bloque>` | en qué orden se ejecutan las tareas listas y la gestión automática del worktree |
| Tarea | `/coordinar <cambio> <tarea>` | cómo se implementa |
| Gate | `/revisar` | si la evidencia cumple; no es opcional |
| Cierre | `/curar`, `/opsx-sync`, `/opsx-archive` | qué regla cambia y cuándo se archiva; `/opsx-verify` es opcional |


</details>

## `/estado`: el observador determinista

`/estado` ejecuta `node scripts/docs-sync.mjs --estado` y muestra su salida **tal cual** (en un worktree se acota automáticamente al carril actual y lista el resto en `OTROS CARRILES`; admite `--self`, `--all`, `--lane <cambio> [bloque]`, `--json`, `--fetch` y `--historial`). No interpreta el estado ni ejecuta la recomendación.

<svg class="diagram" viewBox="0 0 760 240" role="img" aria-label="Estados de /estado: listo, mergear, completo y archivado; paradas bloqueado, esperando y aparcado">
  <defs>
    <marker id="state-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6ee7a8"/>
    </marker>
  </defs>

  <g>
    <rect x="20" y="40" width="150" height="62" rx="12" fill="#0d1319" stroke="#6ee7a8"/>
    <text x="95" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">listo</text>
    <text x="95" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">hay tarea o carril</text>
  </g>
  <g>
    <rect x="230" y="40" width="150" height="62" rx="12" fill="#0d1319" stroke="#6ee7a8"/>
    <text x="305" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">mergear</text>
    <text x="305" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">PR sin mergear</text>
  </g>
  <g>
    <rect x="440" y="40" width="150" height="62" rx="12" fill="#0d1319" stroke="#6ee7a8"/>
    <text x="515" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="15" font-weight="600">completo</text>
    <text x="515" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">todo mergeado</text>
  </g>
  <g>
    <rect x="650" y="40" width="90" height="62" rx="12" fill="#0d1319" stroke="#22303a"/>
    <text x="695" y="66" text-anchor="middle" fill="#e6edf3" font-family="system-ui" font-size="14" font-weight="600">archivado</text>
    <text x="695" y="86" text-anchor="middle" fill="#93a4b3" font-family="system-ui" font-size="11">historial</text>
  </g>

  <line pathLength="1" x1="170" y1="71" x2="230" y2="71" stroke="#6ee7a8" stroke-width="2" marker-end="url(#state-arrow)"/>
  <line pathLength="1" x1="380" y1="71" x2="440" y2="71" stroke="#6ee7a8" stroke-width="2" marker-end="url(#state-arrow)"/>
  <line pathLength="1" x1="590" y1="71" x2="650" y2="71" stroke="#6ee7a8" stroke-width="2" marker-end="url(#state-arrow)"/>

  <path d="M95 102v38" stroke="#f0b429" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="110" y="126" fill="#f0b429" font-family="system-ui" font-size="10">si no puede avanzar</text>

  <rect x="20" y="150" width="720" height="72" rx="14" fill="#10161c" stroke="#22303a" stroke-dasharray="4 4"/>
  <text x="36" y="172" fill="#93a4b3" font-family="system-ui" font-size="10" letter-spacing="0.08em">PARADAS</text>

  <g>
    <rect x="36" y="182" width="220" height="28" rx="8" fill="#0d1319" stroke="#f87171"/>
    <text x="48" y="200" fill="#f87171" font-family="system-ui" font-size="12" font-weight="600">bloqueado</text>
    <text x="120" y="200" fill="#93a4b3" font-family="system-ui" font-size="11">CI rojo o árbol sucio</text>
  </g>
  <g>
    <rect x="270" y="182" width="220" height="28" rx="8" fill="#0d1319" stroke="#f0b429"/>
    <text x="282" y="200" fill="#f0b429" font-family="system-ui" font-size="12" font-weight="600">esperando</text>
    <text x="362" y="200" fill="#93a4b3" font-family="system-ui" font-size="11">CI en curso</text>
  </g>
  <g>
    <rect x="504" y="182" width="220" height="28" rx="8" fill="#0d1319" stroke="#22303a"/>
    <text x="516" y="200" fill="#93a4b3" font-family="system-ui" font-size="12" font-weight="600">aparcado</text>
    <text x="586" y="200" fill="#93a4b3" font-family="system-ui" font-size="11">sin tarea lista</text>
  </g>
</svg>

<details class="deep-dive">
<summary>Ver tabla, secuencia y estados</summary>

| CAMBIO         | TAREAS | BLOQUE | CARRIL                | PR  | CI | ESTADO  | MOTIVO              |
|----------------|--------|--------|-----------------------|-----|----|---------|---------------------|
| `acme-billing` | 4/7    | 2      | `feat/acme-billing-2` | —   | —  | listo   | —                   |
| `acme-notes`   | 6/6    | 1      | `feat/acme-notes-1`   | #42 | ✓  | mergear | mergea el bloque 1  |

```text
COMANDO: —
MOTIVO: mergea el bloque 1

SECUENCIA acme-notes · 6/6
[hecho]     /openspec-review acme-notes
[hecho]     /coordinar acme-notes 1
[siguiente] mergear bloque 1 (#42)
[pendiente] /opsx-archive acme-notes
```

`SECUENCIA` se dibuja por bloque del plan —revisión de artefactos, implementación y `mergear bloque N` de cada bloque, y archivo—. La implementación de un bloque consta como `[hecho]` cuando todas sus tareas están hechas; `mergear bloque N`, cuando el merge ha entrado en `main`; la revisión de artefactos, cuando la fila `artefactos` está en `APROBADO`. `[siguiente]` marca el `COMANDO` recomendado o `mergear bloque N` cuando `ESTADO = mergear`.

`COMANDO: —` con `[siguiente] mergear bloque N` es intencionado: el siguiente paso no es un comando del harness, es una acción humana. Los comandos de git, carril, gates y PR los ejecuta el coordinador y no aparecen.

`ESTADO` tiene seis valores para los cambios activos:

<a id="tabla-de-estados"></a>

| Estado | Qué significa | Qué haces |
|---|---|---|
| `listo` | hay una tarea lista o un carril en curso | sigue la recomendación |
| `mergear` | bloque terminado y limpio, PR sin mergear | mergea la PR |
| `bloqueado` | CI rojo o árbol sucio | corrige el fallo |
| `esperando` | CI en curso | espera |
| `aparcado` | sin tarea lista | revisa dependencias o divide |
| `completo` | todo hecho y mergeado | archiva |

`--historial` añade los archivados con `ESTADO = archivado` y una línea `ARCHIVADOS: N`; si hay curación pendiente, muestra `CURACIÓN: …`. PR y CI se leen con `gh`; sin `gh`, esas columnas muestran `?` o `—`. El detalle de la secuencia, la lectura del worktree y el fallback REST está en [Cómo se opera](operacion.html#docs-sync).

</details>

## ¿Y el worktree del bloque?

<details class="deep-dive">
<summary>Ver cómo se abre y retira el carril</summary>


`/coordinar` gestiona el carril automáticamente: `worktree-deps.mjs open` sincroniza `main` con `--ff-only`, retira carriles anteriores ya mergeados y limpios, comprueba raíz limpia y artefactos aprobados, enlaza dependencias y mueve la sesión. `/curar` y el archivo retiran el último carril mergeado con `close <cambio>`. Si el carril del bloque anterior existe y **no** está mergeado en `main`, el estado deja `COMANDO: —` con `MOTIVO: mergea el bloque N`: primero se mergea la PR anterior y el siguiente carril sale de `main` actualizado.

Para mantenimiento manual por separado sigue disponible `node scripts/worktree-deps.mjs open|close`. El detalle de `worktree-deps` está en [Cómo se opera](operacion.html#worktree-deps).


</details>

## ¿`/coordinar` es siempre el primero?

<details class="deep-dive">
<summary>Ver la respuesta</summary>


No. Es el primero **de un bloque ya planificado**. Antes van `/opsx-propose` y `/openspec-review`.

`/coordinar` no es el coordinador del proyecto entero: ejecuta las tareas listas de un bloque, en el orden del plan, y para en las paradas: una tarea `[HARD]` recién revisada, la tercera ronda de `CAMBIOS NECESARIOS`, un permiso, una colisión, un CI rojo o el fin del bloque.


</details>

## ¿`/coordinar` decide si toca implementar, revisar o curar?

<details class="deep-dive">
<summary>Ver qué decide cada uno</summary>


No. La decisión no es suya:

- **Implementar** lo decide el plan: la tarea está pendiente y sus dependencias están hechas.
- **Revisar** lo decide el nivel: `[HARD]` por tarea; NORMAL y `[FAST]` por bloque. No es opcional.
- **Curar** es del cierre del cambio, no del bucle de tarea ni de cada bloque, y propone sin cambiar reglas.

Si un coordinador pudiera decidir si revisar, podría saltarse el gate. Por eso `/estado` recomienda y `/coordinar` ejecuta, pero ninguno sustituye al plan ni al nivel.


</details>

## ¿Pueden trabajar varias personas a la vez?

<details class="deep-dive">
<summary>Ver los límites del multiusuario</summary>


Sí, con límites claros: 2–4 personas, cambios independientes y un dueño por bloque.

- Los bloques de un mismo cambio son seriales: el siguiente sale de `main` con el anterior mergeado.
- No hay claims ni merge queue. La rama remota y la PR abierta son la única señal compartida; si dos clones abren el mismo bloque, el segundo lo descubre al empujar.
- `Dominios` se valida al abrir carril: `worktree-deps open` cruza `> Dominios:` contra otros carriles abiertos sin mergear (locales o en `origin`) y para o avisa según `automation.domainCollision` en `harness.config.json`.
- `docs/index.md` y `MEMORY.md` solo se escriben en `main`, automáticamente al cerrar/archivar el cambio (`/curar` y `/opsx-archive`); en carriles y en `--check` su desfase es solo aviso y no rompe el CI.
- `comandos.md` registra el autor de cada comando y `/estado` lee también las ramas de `origin` del último `fetch` (usa `--fetch` para refrescar `origin`); si un carril existe solo en `origin`, lee su `tasks.md` remoto y lo marca `esperando` (`COMANDO: —`) para no pisarlo; un carril sin empujar sigue siendo invisible.


</details>

## Las confusiones típicas

<details class="deep-dive">
<summary>Ver las diferencias</summary>


### `/coordinar` con tarea vs con bloque

`/coordinar <cambio> <tarea>` ejecuta una sola tarea y para. `/coordinar <cambio> <bloque>` encadena las tareas listas del bloque y para en las paradas. Para una tarea `[HARD]`, lo normal es `/coordinar <cambio> <tarea>` y `/revisar`; el bloque puede empezar por ella, pero parará después de su revisión.

### `/revisar` vs `/openspec-review`

`/revisar` mira código y tests después de implementar. `/openspec-review` mira proposal, specs, design y tasks antes de codificar; solo se repite si cambian los artefactos. Uno comprueba la evidencia; el otro, el contrato.

### `/curar` vs `/revisar`

`/curar` no revisa código: lee la traza y propone 0–3 filas para `docs/harness.md`. No cambia una regla sin aprobación. `/revisar` emite un veredicto sobre el alcance implementado.


</details>

## ¿Dónde quedan los `WARNING` de una revisión?

<details class="deep-dive">
<summary>Ver dónde quedan</summary>


En `tasks.md`, no en la conversación. `openspec-reviewer` cierra con una tabla de hallazgos y los contadores (`0 C · 7 W · 6 S`); el coordinador la copia a `## Hallazgos` con una disposición por fila, tomada de § Triaje: `corregido`, `Ahora`, `Bloque N`, `Después` o `Fuera`. `APROBADO` exige que no haya `CRITICAL` y que ninguna fila quede sin disposición: un `Ahora` se corrige antes de abrir carril, un `Bloque` entra como criterio de la tarea y `/curar` comprueba al archivar que no quede ninguno abierto. Se pregunta al usuario en bloque, una vez por ronda, solo si el hallazgo cambia alcance, toca contrato, la prioridad no está clara o el arreglo obliga a rehacer trabajo ya escrito.


</details>

## ¿Qué hago si `/revisar` devuelve `CAMBIOS NECESARIOS`?

<details class="deep-dive">
<summary>Ver el procedimiento</summary>


Se reabre la tarea, se corrige con el mismo `implementer` y se revisa el delta. El brief no se ablanda y el tope es de tres rondas; si la tercera sigue en rojo, se para y decide el usuario.


</details>

## ¿Dónde queda la evidencia?

<details class="deep-dive">
<summary>Ver dónde se registra</summary>


En la matriz **escenario → evidencia** del informe, en la sección `## Revisiones` de `tasks.md` y en los trailers del commit. Un test que solo comprueba el encolado no cubre un escenario de entrega.


</details>

## ¿Qué es un bloque y un nivel?

<details class="deep-dive">
<summary>Ver la definición</summary>


El **bloque** es el encabezado `## N.` de `tasks.md`; el **nivel** es la etiqueta de cada tarea (`[HARD]`, NORMAL o `[FAST]`). Ambos se escriben al planificar, no al coordinar. El nivel decide el modelo y la cadencia de revisión. [Ver el método](metodo.html#nivel-y-revision).


</details>

## ¿Quién elige las decisiones de arquitectura en `/opsx-propose`?

<details class="deep-dive">
<summary>Ver cómo se decide</summary>


El humano, nunca el agente en silencio. Si `design.md` requiere una decisión estructural no fijada ya por el repositorio —modelo de concurrencia, persistencia, colas, dependencias nuevas o fronteras entre módulos—, el coordinador presenta 2–3 opciones con sus *trade-offs* y espera elección antes de generar los artefactos. Si el patrón ya existe en el código, lo sigue sin preguntar y deja en `design.md` la opción elegida y las descartadas.


</details>