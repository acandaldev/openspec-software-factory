# Un cambio completo en 5 minutos

Imagina que tienes una API de notas y quieres añadir **etiquetas** (`POST /notes` acepta `tags` y `GET /notes?tag=trabajo` filtra). Así se vive el ciclo entero con la fábrica, paso a paso y sin magia.

<!-- TOC -->

## 1. Proponer el cambio

Abres OpenCode en `main` y describes lo que necesitas:

```
/opsx-propose "añadir etiquetas a las notas y filtrar por etiqueta"
```

OpenSpec genera cuatro ficheros en `openspec/changes/etiquetas/`:

- `proposal.md`: por qué hacemos esto y qué queda fuera.
- `specs/`: escenarios verificables (p. ej. *si filtro por `trabajo`, solo devuelve notas con esa etiqueta; si una etiqueta viene vacía, devuelve `400`*).
- `design.md`: qué ficheros y contratos se tocan.
- `tasks.md`: el plan en bloques pequeños, con nivel de dificultad y capa de prueba:

```markdown
## 1. Modelo, validación y filtro
> Entrega: crear y filtrar notas por etiqueta · Dominios: api, notes

- [ ] 1.1 [HARD] Añadir `tags` al modelo y validar formato (test: unit)
- [ ] 1.2 Endpoint `GET /notes?tag=` con filtro por etiqueta (test: integration) (dep: 1.1)
- [ ] 1.3 Documentar el parámetro `tag` en la guía de API (test: none) (dep: 1.2)
```

## 2. Revisar el plan antes de programar

Antes de escribir una sola línea de código, pasas la puerta de diseño:

```
/openspec-review etiquetas
```

El subagente `openspec-reviewer` (solo lectura) comprueba que cada requisito de la spec tiene escenario y tarea asignada. Si todo encaja, marca `artefactos = APROBADO` y commitea la propuesta en `main`. Si falta un borde (por ejemplo, qué pasa con mayúsculas o espacios), te avisa **ahora**, cuando cambiar el plan cuesta segundos.

## 3. Ejecutar el bloque entero con un solo comando

Lanzas el coordinador sobre el bloque 1:

```
/coordinar etiquetas 1
```

A partir de aquí, la fábrica trabaja por ti en piloto supervisado:

1. **Abre un carril limpio:** crea el worktree `paralelo/etiquetas-1` y la rama `feat/etiquetas-1`, comprueba que nadie más está tocando `Dominios: api, notes` y enlaza dependencias.
2. **Calcula el siguiente paso:** ejecuta `docs-sync --decide` (determinista, 0 tokens) para elegir lote y modelo.
3. **Resuelve `1.1 [HARD]`:** lanza al `implementer` con el modelo más potente, pasa build + tests + formato y hace el commit con trailers de trazabilidad.
4. **Revisa `1.1` con otro modelo:** lanza al `reviewer` sobre una copia congelada del commit. Como `1.1` es `[HARD]`, se revisa al momento.

### Qué pasa cuando el revisor caza un bug real

Supongamos que el `implementer` olvidó normalizar `" Trabajo "` a `"trabajo"` y el test no lo cubría. El `reviewer` responde **`CAMBIOS NECESARIOS`** indicando exactamente el fallo y la causa (`Review-Causa`).

El coordinador **no te molesta por ello**: reabre `1.1`, devuelve el diagnóstico al `implementer` para que corrija el código y añada el test, y vuelve a lanzar al `reviewer`. Esta vez sale **`APROBADO`**.

*(Si una misma causa falla 2 veces seguidas o llega a 3 rondas, el bucle se detiene y te pide ayuda en lugar de quemar tokens dando vueltas.)*

Tras aprobar `1.1 [HARD]`, con `automation.pauseAfterHard: true` (por defecto) el coordinador pausa para que inspecciones la revisión y retomas con `/coordinar etiquetas 1`; con `pauseAfterHard: false` encadena solo la tarea siguiente.

5. **Completa el resto del bloque:** ejecuta `1.2` y `1.3` en un mismo lote NORMAL, corre la suite completa de tests, pasa la revisión final del bloque, empuja la rama y espera a que el CI salga verde.
6. **Prepara la PR:** abre la Pull Request a `main` (o te pide confirmación si `automation.openPr` está en `"ask"`).

## 4. Mergear y cerrar el cambio

En GitHub revisas una PR pequeña, limpia y con CI verde, y la mergeas con **merge commit** (para conservar la traza). De vuelta en `main`, cierras con dos comandos:

```
/curar etiquetas
/opsx-archive etiquetas
```

- **`/curar`** lee el historial del cambio y detecta que el fallo de normalización podría repetirse en otros endpoints. Te propone una regla concreta para `docs/harness.md`; solo se guarda si tú la apruebas. Además retira el worktree ya mergeado.
- **`/opsx-archive`** archiva `etiquetas`, sincroniza la spec viva en `openspec/specs/` y actualiza `MEMORY.md` y `docs/index.md` automáticamente.

## ¿Y si me pierdo a mitad del camino?

En cualquier momento —el lunes por la mañana o tras cambiar de rama— ejecutas `/estado`:

````text
| CAMBIO      | TAREAS | BLOQUE | CARRIL             | PR  | CI    | ESTADO  | MOTIVO                   |
|-------------|--------|--------|--------------------|-----|-------|---------|--------------------------|
| `etiquetas` | 3/3    | 1      | `feat/etiquetas-1` | #12 | verde | mergear | mergea el bloque 1 (#12) |

```text
COMANDO: —
MOTIVO: mergea el bloque 1 (#12)

SECUENCIA etiquetas · 3/3
[hecho]     /openspec-review etiquetas
[hecho]     /coordinar etiquetas 1
[siguiente] mergear bloque 1 (#12)
[pendiente] /opsx-archive etiquetas
```
````

Sin releer chats largos ni gastar tokens: git y `tasks.md` son la única fuente de verdad.

<p class="actions"><a class="cta" href="adopcion.html">Empezar en mi proyecto</a><a class="cta ghost" href="metodo.html">Entender el método</a><a class="cta ghost" href="faq.html">Preguntas frecuentes</a></p>
