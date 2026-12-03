# Preguntas frecuentes

Si no sabes qué comando toca, ejecuta `/estado`. Ejecuta `docs-sync --estado` y te devuelve una tabla fija por cambio, la secuencia de comandos del cambio y el siguiente comando. El histórico de cada cambio está en `openspec/changes/<cambio>/comandos.md`: qué se propuso, qué se ejecutó, qué se bloqueó y qué se omitió.

## ¿Qué comando uso?

| Si quieres… | Comando | Quién lo ejecuta |
|---|---|---|
| Crear el cambio y sus artefactos | `/opsx-propose` | sesión principal |
| Saber qué toca ahora | `/estado` | sesión principal |
| Revisar el contrato antes de codificar | `/openspec-review` | `openspec-reviewer` |
| Implementar una tarea o un lote | `/implementar` | `implementer` |
| Revisar código y tests | `/revisar` | `reviewer` |
| Encadenar las tareas listas de un bloque (y gestionar su carril) | `/coordinar` | sesión principal |
| Mejorar el harness con la traza | `/curar` | sesión principal |
| Cerrar el cambio | `/opsx-verify` → `/opsx-sync` → `/opsx-archive` | sesión principal |
| Preparar o retirar un carril por separado (opcional) | `/preparar-carril` · `/cerrar-carril` | sesión principal |

Los comandos no compiten: cada uno tiene un ámbito distinto.

| Ámbito | Comandos | Qué deciden |
|---|---|---|
| Cambio | `/opsx-propose`, `/openspec-review` | qué se construye y si el contrato es coherente |
| Bloque | `/coordinar` (y opcionales `/preparar-carril`, `/cerrar-carril`) | en qué orden se ejecutan las tareas listas y la gestión automática del worktree |
| Tarea | `/implementar` | cómo se implementa |
| Gate | `/revisar` | si la evidencia cumple; no es opcional |
| Cierre | `/curar`, `/opsx-verify`, `/opsx-sync`, `/opsx-archive` | qué regla cambia y cuándo se archiva |

## `/estado`: el observador determinista

`/estado` ejecuta `node scripts/docs-sync.mjs --estado` y muestra su salida **tal cual**. No interpreta el estado ni ejecuta la recomendación.

| CAMBIO         | TAREAS | BLOQUE | CARRIL                | PR | CI | ESTADO | MOTIVO |
|----------------|--------|--------|-----------------------|----|----|--------|--------|
| `acme-billing` | 4/7    | 2      | `feat/acme-billing-2` | —  | —  | listo  | —      |

```text
COMANDO: /coordinar acme-billing 2
MOTIVO: siguiente tarea lista del bloque 2

SECUENCIA acme-billing · 4/7
[hecho]     /openspec-review acme-billing
[hecho]     /coordinar acme-billing 1
[hecho]     mergear bloque 1
[siguiente] /coordinar acme-billing 2
[pendiente] mergear bloque 2
[pendiente] /opsx-archive acme-billing
```

`SECUENCIA` se dibuja por bloque del plan —revisión de artefactos, implementación y `mergear bloque N` de cada bloque, y archivo— y conserva los bloques cerrados: un bloque es `[hecho]` cuando lo están todas sus tareas, su merge al entrar en `main`, y la revisión solo cuando la fila `artefactos` está en `APROBADO`. `[siguiente]` marca el `COMANDO` recomendado o `mergear bloque N` cuando `ESTADO = mergear`; un cambio completo sin `APROBADO` vuelve a revisión en vez de recomendar el archivo. Si hay un worktree activo sin mergear, lee su `tasks.md` para reflejar el avance real incluso si lanzas `/estado` desde `main`. `MOTIVO` explica la recomendación (avisando si el comando abrirá un carril o retirará uno anterior ya mergeado). Los comandos de git, carril, gates y PR los ejecuta el coordinador y no aparecen; `comandos.md` es auditoría y no se lee.

`ESTADO` tiene seis valores fijos para los cambios activos: `completo`, `listo`, `mergear`, `aparcado`, `esperando` y `bloqueado`. `--historial` añade los archivados con `ESTADO = archivado` y una línea `ARCHIVADOS: N`; si hay curación pendiente, muestra `CURACIÓN: …`. Un fallo real (CI rojo o árbol sucio) deja `ESTADO = bloqueado` y `COMANDO: —` sin marcar `[siguiente]`; cuando un bloque está terminado y limpio esperando tu merge de la PR, muestra `ESTADO = mergear` y marca `[siguiente] mergear bloque N (#PR)`. Un cambio `completo` recomienda `/opsx-archive` (que retira cualquier carril mergeado pendiente): la curación se exige al archivar; la verificación es advisory y queda cubierta por la revisión y el CI. La tabla no usa el último CI de `main` como si fuera el del carril; sin PR, la columna `CI` es `—`. PR y CI se leen con `gh` (con *fallback* REST a `gh run list` si el token restringe GraphQL); sin `gh`, esas columnas muestran `?` o `—`.

## ¿Y el worktree del bloque?

`/coordinar` e `/implementar` gestionan el worktree automáticamente con `scripts/worktree-deps.mjs open`: si el carril `paralelo/<cambio>-<bloque>` no existe, sincronizan la rama principal con `--ff-only`, retiran automáticamente cualquier carril anterior ya mergeado y limpio, comprueban raíz limpia y artefactos aprobados, enlazan dependencias en modo estricto, indexan con CodeGraph si está instalado, hacen rollback si algo falla y mueven la sesión. Al terminar el cambio, `/curar` y el paso previo a `/opsx-archive` retiran el último carril mergeado con `worktree-deps.mjs close <cambio>`. `/preparar-carril` y `/cerrar-carril` siguen existiendo como comandos opcionales de mantenimiento por si quieres abrir o retirar un carril manualmente. Si el carril del bloque anterior existe y **no** está mergeado en `main`, el estado deja `COMANDO: —` con `MOTIVO: mergea el bloque N`: primero se mergea la PR del bloque anterior y el siguiente carril sale de `main` actualizado.

## ¿`/coordinar` es siempre el primero?

No. Es el primero **de un bloque ya planificado**. Antes van `/opsx-propose` y `/openspec-review`.

`/coordinar` no es el coordinador del proyecto entero: ejecuta las tareas listas de un bloque, en el orden del plan, y para en las paradas: una tarea `[HARD]` recién revisada, la tercera ronda de `CAMBIOS NECESARIOS`, un permiso, una colisión, un CI rojo o el fin del bloque.

## ¿`/coordinar` decide si toca implementar, revisar o curar?

No. La decisión no es suya:

- **Implementar** lo decide el plan: la tarea está pendiente y sus dependencias están hechas.
- **Revisar** lo decide el nivel: `[HARD]` por tarea; NORMAL y `[FAST]` por bloque. No es opcional.
- **Curar** es del cierre del bloque o del cambio, no del bucle de tarea, y propone sin cambiar reglas.

Si un coordinador pudiera decidir si revisar, podría saltarse el gate. Por eso `/estado` recomienda y `/coordinar` ejecuta, pero ninguno sustituye al plan ni al nivel.

## Las tres confusiones típicas

### `/implementar` vs `/coordinar`

`/implementar` hace una tarea o un lote concreto. `/coordinar` encadena las tareas listas de un bloque y para en las paradas. Para una tarea `[HARD]`, lo normal es `/implementar` y `/revisar`; `/coordinar` puede empezar por ella, pero parará después de su revisión.

### `/revisar` vs `/openspec-review`

`/revisar` mira código y tests después de implementar. `/openspec-review` mira proposal, specs, design y tasks antes de codificar o al cerrar el cambio. Uno comprueba la evidencia; el otro, el contrato.

### ¿Dónde quedan los `WARNING` de una revisión?

En `tasks.md`, no en la conversación. `openspec-reviewer` cierra con una tabla de hallazgos y los contadores (`0 C · 7 W · 6 S`); el coordinador la copia a `## Hallazgos` con una disposición por fila, tomada de § Triaje: `corregido`, `Ahora`, `Bloque N`, `Después` o `Fuera`. `APROBADO` exige que no haya `CRITICAL` y que ninguna fila quede sin disposición: un `Ahora` se corrige antes de abrir carril, un `Bloque` entra como criterio de la tarea y `/curar` comprueba al archivar que no quede ninguno abierto. Se pregunta al usuario en bloque, una vez por ronda, solo si el hallazgo cambia alcance, toca contrato, la prioridad no está clara o el arreglo obliga a rehacer trabajo ya escrito.

### `/curar` vs `/revisar`

`/curar` no revisa código: lee la traza y propone 0–3 filas para `docs/harness.md`. No cambia una regla sin aprobación. `/revisar` emite un veredicto sobre el alcance implementado.

## ¿Qué hago si `/revisar` devuelve `CAMBIOS NECESARIOS`?

Se reabre la tarea, se corrige con el mismo `implementer` y se revisa el delta. El brief no se ablanda y el tope es de tres rondas; si la tercera sigue en rojo, se para y decide el usuario.

## ¿Dónde queda la evidencia?

En la matriz **escenario → evidencia** del informe, en la sección `## Revisiones` de `tasks.md` y en los trailers del commit. Un test que solo comprueba el encolado no cubre un escenario de entrega.

## ¿Qué es un bloque y un nivel?

El **bloque** es el encabezado `## N.` de `tasks.md`; el **nivel** es la etiqueta de cada tarea (`[HARD]`, NORMAL o `[FAST]`). Ambos se escriben al planificar, no al coordinar. El nivel decide el modelo y la cadencia de revisión. [Ver el método](metodo.html#nivel-y-revision).

## ¿Quién elige las decisiones de arquitectura en `/opsx-propose`?

El humano, nunca el agente en silencio. Si `design.md` requiere una decisión estructural no fijada ya por el repositorio —modelo de concurrencia, persistencia, colas, dependencias nuevas o fronteras entre módulos—, el coordinador presenta 2–3 opciones con sus *trade-offs* y espera elección antes de generar los artefactos. Si el patrón ya existe en el código, lo sigue sin preguntar y deja en `design.md` la opción elegida y las descartadas.
