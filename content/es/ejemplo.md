# Ejemplo: de la idea al cambio archivado

> **En 30 segundos.** El caso completo de `acme-notes`: dos bloques y once tareas, de `/opsx-propose` a `/opsx-archive`. Si solo quieres ver el bucle, empieza por el [ejemplo rápido](#ejemplo-rapido-5-minutos).

> Este recorrido asume que ya creaste el repositorio desde el template y ejecutaste `node bootstrap.mjs`. Si todavía no lo has hecho, empieza por [Cómo se adopta](adopcion.html).

## Ejemplo rápido (5 minutos)

Un cambio mínimo, `saludos`: un bloque y tres tareas. Es el mismo bucle que el caso completo, sin ceremonia.

```md
## 1. Saludar por nombre
> Entrega: saludo personalizado de extremo a extremo · Dominios: api, ui

- [ ] 1.1 [HARD] Endpoint GET /hello?name= (test: integration)
- [ ] 1.2 NORMAL Validación y error 400 (test: unit+integration)
- [ ] 1.3 [FAST] Formulario en la interfaz (test: e2e)
```

```text
/opsx-propose "saludos por nombre"
/openspec-review saludos
/coordinar saludos 1.1
/revisar saludos 1.1
/coordinar saludos 1
# abre la PR, espera el CI y mergea
/curar saludos
/opsx-sync saludos
/opsx-archive saludos
```

`/curar` se ejecuta al cerrar el cambio. `/openspec-review` solo se repite si cambian los artefactos y `/opsx-verify` es opcional.

<div class="story quick-flow" data-reveal>
  <div class="story-step">
    <span class="story-label">Spec</span>
    <strong>Proponer</strong>
    <p><code>/opsx-propose</code> crea proposal, spec, design y tasks.</p>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <span class="story-label">Revisión</span>
    <strong>Revisar</strong>
    <p><code>/openspec-review</code> aprueba el contrato o deja hallazgos.</p>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <span class="story-label">Implementación</span>
    <strong>Implementar</strong>
    <p><code>/coordinar</code> y <code>/revisar</code> cierran <code>1.1</code>; <code>/coordinar</code> con el bloque hace el resto.</p>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <span class="story-label">Cierre</span>
    <strong>Cerrar</strong>
    <p>Merge, <code>/curar</code> y la secuencia de archivo.</p>
  </div>
</div>

> El ejemplo completo, con dos bloques y once tareas, sigue debajo. Los términos —cambio, bloque, carril, tarea, nivel, gate, mutación— están en el [glosario](metodo.html#glosario).

## El caso completo: acme-notes

`acme-notes` es una aplicación pequeña de notas: una API, una interfaz y un equipo de dos personas. No es un caso real; es un proyecto imaginario para ver la secuencia completa sin ruido de dominio.

> Los comandos de este recorrido son los del adaptador OpenCode de la v0.1. El método —spec, gates y traza— es el mismo con otro harness.

El cambio se llama `notas`. Tiene **dos bloques** y **once tareas**. Un bloque es una fase que se puede integrar sola; una tarea es un trozo pequeño con su propio commit. El ejemplo enseña cuándo se llama a cada comando y qué deja cada paso antes de pasar al siguiente; el deploy se decide al cerrar el carril.

## El plan se escribe antes de programar

Todo empieza con una petición, no con código. Escribes lo que quieres con `/opsx-propose "una app de notas con etiquetas, búsqueda y archivo"`; OpenSpec deriva el nombre `notas` y crea la propuesta, la spec, el diseño y las tareas. Después, una persona revisa el resultado y ajusta los bloques y los niveles.

El `tasks.md` del ejemplo queda así:

```md
## 1. Crear y listar notas
> Entrega: alta y listado de notas de extremo a extremo · Dominios: migraciones, notes-api, notes-ui

- [ ] 1.1 [HARD] Modelo, migración y repositorio de notas (test: integration)
- [ ] 1.2 NORMAL POST /notes con validación (test: unit+integration)
- [ ] 1.3 NORMAL GET /notes y listado (test: integration)
- [ ] 1.4 [FAST] Formulario para crear una nota (test: e2e)
- [ ] 1.5 [FAST] Lista de notas en la interfaz (test: unit)
- [ ] 1.6 [FAST] Estado vacío y mensajes de error (test: unit)

## 2. Editar y archivar
> Entrega: edición segura y filtro de archivo · Dominios: notes-api, notes-ui

- [ ] 2.1 [HARD] Editar una nota sin perder cambios (test: integration)
- [ ] 2.2 NORMAL Archivar una nota (test: integration)
- [ ] 2.3 [FAST] Filtro de activas y archivadas (test: unit)
- [ ] 2.4 [FAST] Editar una nota desde la interfaz (test: e2e)
- [ ] 2.5 [FAST] Archivar desde la interfaz (test: e2e)
```

### Cómo se leen los niveles

Los niveles deciden el modelo, el tamaño del lote y cuándo se revisa; la tabla canónica está en [Nivel y revisión](metodo.html#nivel-y-revision). En este ejemplo, `1.1` y `2.1` son `[HARD]`; `1.2`, `1.3` y `2.2` son `NORMAL`; el resto son `[FAST]`.

Los bloques, los niveles y la capa de verificación `(test: unit|integration|e2e|none)` **los escribe la planificación**, normalmente con `/opsx-propose` y revisión humana. El coordinador no los inventa: lee el bloque que se le pide y copia nivel y `Brief-Test`. Si falta la etiqueta de nivel, la tarea se trata como `NORMAL`; si falta `(test: ...)`, `docs-sync --plan` avisa y `/openspec-review` audita que la capa encaje con el riesgo antes de abrir rama.

> **Apertura y retirada de carriles.** Al arrancar el bloque 1 con `/coordinar`, se ejecuta `worktree-deps.mjs open notas 1` (crea `paralelo/notas-1`, enlaza dependencias con `--strict`, indexa con CodeGraph si está activo y hace rollback si falla). Al empezar el bloque 2 tras mergear el bloque 1, `worktree-deps.mjs open notas 2` sincroniza `main` con `--ff-only`, retira automáticamente el carril mergeado `paralelo/notas-1` y abre `paralelo/notas-2`. Al cerrar el cambio, `/curar` y el archivo retiran el último carril con `worktree-deps.mjs close notas`. (`node scripts/worktree-deps.mjs open|close` sigue disponible en CLI si quieres abrir o retirar un carril manualmente.)

## Paso a paso

Diez pasos; despliega el que te interese. El ejemplo rápido de arriba ya muestra el orden.

<details class="deep-dive">
<summary><span class="step-index">1</span> Planificar el cambio</summary>

**Comando:** `/opsx-propose "una app de notas con etiquetas, búsqueda y archivo"`

**Qué pasa:** OpenSpec deriva el nombre `notas` y crea una carpeta para el cambio con cuatro piezas: `proposal.md` (qué se quiere), `specs/notas/spec.md` (qué debe ser verdad), `design.md` (cómo se hará) y `tasks.md` (el trabajo en orden).

**Qué miras:** que `tasks.md` tenga bloques claros, tareas pequeñas y una etiqueta por tarea. Todavía no se toca el código.

**Por qué ahora:** sin `tasks.md` no hay nada que implementar ni revisar. El contrato es la entrada del resto del proceso.

</details>

<details class="deep-dive">
<summary><span class="step-index">2</span> Revisar el contrato antes de codificar</summary>

**Comando:** `/openspec-review notas`

**Qué pasa:** el revisor de specs lee proposal, spec, design y tasks. No mira código. Busca contradicciones: una capacidad sin spec, una tarea sin verificación o una decisión que no aparece en ninguna tarea.

**Qué miras:** un veredicto y, si hay hallazgos, una lista con fichero y línea. Si el plan está incoherente, se corrige antes de implementar.

**Por qué ahora:** cambiar el plan es barato; cambiar código construido sobre un plan equivocado, no.

</details>

<details class="deep-dive">
<summary><span class="step-index">3</span> Implementar la tarea <code>[HARD]</code> del bloque 1</summary>

**Comando:** `/coordinar notas 1.1`

**Qué pasa:** el coordinador crea el worktree del bloque (`paralelo/notas-1`) y la rama (`feat/notas-1`). Después escribe el brief de `1.1` y lanza al `implementer` con el modelo de `[HARD]`. El implementer escribe el modelo, la migración y el repositorio, añade tests, ejecuta los gates, rompe el código a propósito para comprobar que el test falla y lo revierte. Al final commitea.

**Qué miras:** la tarea `1.1` marcada `[x]`, un commit `feat(notas): 1.1 — …`, la traza con agente, coste y resultado, y el árbol limpio.

**Por qué ahora:** `1.1` es `[HARD]`: toca datos. Se hace sola y se revisa sola para no arrastrar un error de base a las tareas siguientes.

</details>

<details class="deep-dive">
<summary><span class="step-index">4</span> Revisar <code>1.1</code></summary>

**Comando:** `/revisar notas 1.1`

**Qué pasa:** el `reviewer` revisa el rango de commits de la rama, no el árbol sin commitear. Lee los requisitos, ejecuta los gates y la mutación del bloque —o verifica las de `[HARD]`— en una copia congelada y emite un veredicto.

**Qué miras:** `VEREDICTO: APROBADO` o `VEREDICTO: CAMBIOS NECESARIOS`. Si hay cambios, el delta vuelve al mismo implementer, se corrige la tarea y se revisa otra vez. El máximo son tres rondas.

**Por qué ahora:** `[HARD]` se revisa por tarea. Es mejor descubrir un fallo en `1.1` que en la PR del bloque.

</details>

<details class="deep-dive">
<summary><span class="step-index">5</span> Terminar el bloque 1</summary>

**Comando:** `/coordinar notas 1`

**Qué pasa:** el coordinador lee el plan, ve que `1.1` ya está hecha y encadena `1.2` a `1.6`. Agrupa las tareas `NORMAL` y `[FAST]`, lanza al implementer y al reviewer, y para antes de abrir la PR. Al cerrar el bloque ejecuta la suite completa y `docs-sync --check` (en el carril no escribe `docs/index.md` ni `MEMORY.md`).

**Qué miras:** `1.2` a `1.6` marcadas, sus commits y la revisión del bloque. La rama `feat/notas-1` está lista para la PR.

**Por qué ahora:** es el atajo para las tareas que no son `[HARD]`. Si lanzas `/coordinar notas 1` desde el principio, haría `1.1` y pararía después de su revisión `[HARD]`; por eso el ejemplo hace `1.1` a mano y deja el resto al coordinador.

Si prefieres controlar cada tarea, ejecuta `/coordinar notas <tarea>` una a una y cierra con `/revisar notas 1.2-1.6` (revisando también el primer lote si estrenas el carril con él). Es el mismo trabajo con más llamadas.

</details>

<details class="deep-dive">
<summary><span class="step-index">6</span> Abrir y mergear la PR del bloque 1</summary>

**Qué pasa:** la rama `feat/notas-1` se convierte en una PR contra `main`. El CI ejecuta la suite completa. Cuando está en verde y la revisión está registrada, se mergea con merge commit, nunca con squash: los trailers del brief se perderían.

**Qué miras:** CI verde y PR mergeada; **sin deploy todavía**. El bloque integra en `main`; el despliegue se lanza al cerrar el carril. No mezcles dos bloques en la misma PR.

</details>

<details class="deep-dive">
<summary><span class="step-index">7</span> Cerrar el bloque 1</summary>

**Comando:** ninguno. No hace falta curar ni sincronizar índices tras cada bloque: el carril se retira automáticamente al abrir el bloque 2 (o antes en CLI con `node scripts/worktree-deps.mjs close notas 1`), y `docs/index.md`/`MEMORY.md` se sincronizan automáticamente al cerrar/archivar el cambio.

**Qué pasa:** el merge deja `main` verde con el bloque 1. Al arrancar el bloque 2, `/coordinar notas 2` ejecutará `worktree-deps.mjs open notas 2`, retirando el carril mergeado `paralelo/notas-1` y abriendo `paralelo/notas-2`. La curación (`/curar notas`) se hace al cerrar el cambio, no por bloque.

**Qué miras:** `main` verde y la traza del bloque lista; el carril se retirará en el paso 8 y todavía no hay filas nuevas en `docs/harness.md`.

</details>

<details class="deep-dive">
<summary><span class="step-index">8</span> Implementar la tarea <code>[HARD]</code> del bloque 2</summary>

**Comandos:** `/coordinar notas 2.1` y después `/revisar notas 2.1`

**Qué pasa:** se repite el patrón de `1.1`, ahora en el worktree `paralelo/notas-2` y la rama `feat/notas-2`. `2.1` edita una nota sin perder cambios: es `[HARD]` porque un error puede pisar datos.

**Qué miras:** el mismo tipo de evidencia: tarea marcada, commit, tests, mutación y veredicto. Si el revisor pide cambios, se corrige antes de seguir.

</details>

<details class="deep-dive">
<summary><span class="step-index">9</span> Terminar el bloque 2</summary>

**Comando:** `/coordinar notas 2`

**Qué pasa:** encadena `2.2` a `2.5`, agrupa las tareas `NORMAL` y `[FAST]`, revisa el bloque y para antes de la PR. Después se abre la PR, se espera el CI y se mergea. Al cerrar el carril, se lanza **un único deploy** de los dos bloques y se verifica el commit servido.

**Qué miras:** las cinco tareas del bloque cerradas, la suite completa en verde, la PR mergeada y el deploy del carril en verde.

</details>

<details class="deep-dive">
<summary><span class="step-index">10</span> Curar y cerrar el cambio</summary>

Con el cambio ya implementado, mergeado y desplegado en pre:

```text
/curar notas
/opsx-sync notas
/opsx-archive notas
```

`/openspec-review` solo se repite si los artefactos cambiaron; `/opsx-verify` es opcional y advisory. `--estado` no recomienda el archivo sin `APROBADO`.

**Qué pasa:** `/curar` lee la traza del cambio completo y propone 0–3 filas para `docs/harness.md`; el humano aprueba o rechaza. `/opsx-sync` actualiza las specs vivas. `/curar` y `/opsx-archive` sincronizan automáticamente `docs/index.md` y `MEMORY.md` en `main`, retiran cualquier carril mergeado pendiente y archivan el cambio.

**Qué miras:** el cambio en `openspec/changes/archive/`, las specs actualizadas y `docs/index.md`/`MEMORY.md` sincronizados en `main`.

</details>

## El fallo que enseña más que el camino feliz

Durante el bloque 1, el reviewer descubre que `1.2` devuelve `200` cuando la validación falla. El camino no es crear una tarea nueva ni arreglarlo a escondidas:

1. El veredicto es `CAMBIOS NECESARIOS` y la causa queda registrada como `test`: el test no cubría el código de estado.
2. Se reabre `1.2` (`[ ]`), se corrige el endpoint y el test, y se vuelve a marcar.
3. La revisión del arreglo se registra como `1.2 (delta)`. No se añaden requisitos nuevos; se comprueba lo mismo, mejor.
4. En `/curar notas`, la pregunta es: «¿qué regla permitió que el brief no fijara el código de estado?».

La respuesta puede ser una fila:

| Fecha | Origen | Hueco | Decisión | Dónde | Commit |
|---|---|---|---|---|---|
| 24-nov | Incidente | El brief no fijaba el código de estado de validación | Añadir el contrato HTTP al criterio de aceptación | `coordinar` | `pendiente` |

Eso es curar: no parchear el síntoma, cerrar el hueco que lo hizo posible.

## Qué no harías en este ejemplo

- **No empezar por `/coordinar`** sin haber creado y leído `tasks.md`.
- **No lanzar `/coordinar notas 1` esperando que salte la parada `[HARD]`**: parará después de revisar `1.1`.
- **No ejecutar `/curar` por cada tarea ni por bloque**: se ejecuta al cerrar el cambio; `--semana` es un barrido opcional.
- **No mergear con el CI en rojo** ni con la revisión pendiente.
- **No arreglar un hallazgo debilitando el test** o cambiando la regla para que el veredicto pase.
- **No mezclar dos bloques en la misma PR**: cada bloque tiene su rama; el despliegue es una ventana de carril.
