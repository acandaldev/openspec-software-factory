# Pocos scripts, y cada uno con un dueño

<details class="deep-dive">
<summary>Ver los scripts</summary>


La tentación es automatizar con scripts. El método hace lo contrario: escribe reglas en texto y deja scripts solo para lo que un texto no puede garantizar.

## La regla

> Un script nuevo solo se justifica si **elimina una decisión humana** o **impide que un documento mienta**. Si solo reorganiza, no entra. Y todo script debe tener un consumidor en CI; si no, es una herramienta personal.

## Los que sostienen el método

<a id="docs-sync"></a>

### `docs-sync.mjs`

Mantiene tres cosas en sincronía:

- El **índice** de documentación, desde el frontmatter.
- Las **cifras de avance** de la memoria, contando tareas.
- El **archivo de trazas** largas, que salen de `tasks.md` y van a un historial.

Tiene ocho modos:

```bash
node scripts/docs-sync.mjs                 # corrige
node scripts/docs-sync.mjs --check         # valida; falla si algo no cuadra
node scripts/docs-sync.mjs --plan <cambio> # imprime el plan en JSON
node scripts/docs-sync.mjs --estado        # tabla, COMANDO/MOTIVO y SECUENCIA (--self/--all/--lane/--json/--fetch)
node scripts/docs-sync.mjs --siguiente     # solo SIGUIENTE y MOTIVO (--self/--all/--lane/--fetch)
node scripts/docs-sync.mjs --decide        # decisión JSON para el coordinador (acción, lote, modelo y prompt)
node scripts/docs-sync.mjs --registra <cambio> --comando "<comando>" \
  --estado-registro <pendiente|ejecutado|bloqueado|omitido> --origen <usuario|propuesto> \
  [--autor "<nombre>"]
node scripts/docs-sync.mjs --cierre [<cambio>] --comando "<comando>" \
  [--estado-registro <ejecutado|bloqueado|omitido>] [--autor "<nombre>"] [--nota "<texto>"]
```

`--estado` y `--siguiente` leen la traza real: la fila `artefactos` y las revisiones `[HARD]` de `## Revisiones`, las tareas (del worktree activo o desde `origin/<rama>` si el carril es solo remoto, en cuyo caso marca `esperando` con `COMANDO: —` salvo que ya esté completo para `mergear`), el carril del bloque (local o en `origin` del último `fetch`; `--fetch` refresca `origin`) y la PR/CI (con fallback REST `gh run list`). Por defecto, si se ejecutan dentro de un worktree de carril, se acotan a ese carril y listan el resto en `OTROS CARRILES` sin proponer comandos ajenos ni consultar su CI (flags `--self` estricto, `--all` global, `--lane <cambio> [bloque]` y `--json`; `--cierre` aplica el mismo aislamiento y excluye `comandos.md` del chequeo de árbol sucio). En copias de revisión, `HEAD` detached o urgencias `fix/<tema>` devuelven `COMANDO: —`. También bloquean automáticamente si `## Revisiones` acumula 2 rondas consecutivas con la misma `Review-Causa` (o 3 rondas) en un mismo alcance, y `--estado --json` expone el bloque `automation` activo. La tabla `## Hallazgos` es la auditoría de la revisión y no forma parte de la secuencia. `--estado --historial` añade los archivados con `ESTADO = archivado`; sin el flag, una línea `ARCHIVADOS: N` recuerda cuántos hay. Si la revisión de artefactos no está aprobada, recomiendan `/openspec-review`; si una tarea `[HARD]` hecha del bloque activo o sin mergear aún no tiene `APROBADO` en `## Revisiones`, recomiendan `/revisar <cambio> <id>`; con eso cubierto, recomiendan `/coordinar <cambio> <bloque>` (o `/coordinar <cambio> <tarea>` si empieza por `[HARD]`), avisando en `MOTIVO` si se abrirá el carril o se retirará el anterior ya mergeado. Si el carril del bloque anterior o el del bloque en curso (con el cambio completo) está limpio pero aún no está mergeado en `main`, muestra `ESTADO = mergear`, marca `[siguiente] mergear bloque N (#PR)` en `SECUENCIA` y deja `SIGUIENTE: —` con `MOTIVO: mergea el bloque N`; `/opsx-archive` solo aparece con el carril en `main`. No ejecutan la recomendación.

`--registra` mantiene la traza de comandos del cambio en `openspec/changes/<cambio>/comandos.md`: una fila por comando con fecha, estado, origen, autor y nota. El autor se toma de `git config user.name` si no se pasa `--autor`. `/opsx-propose` crea el archivo, la recomendación de `--siguiente` se apunta `pendiente` y el comando que la ejecuta la actualiza; una propuesta nueva marca `omitido` la pendiente anterior. Es auditoría: `--estado` no la lee y `--check` solo exige que exista y sea válida. `docs/index.md` y `MEMORY.md` son compartidos: `docs-sync` solo los escribe en la rama principal y se ejecuta automáticamente al cerrar/archivar el cambio (`/curar` y `/opsx-archive`); en carriles y en `--check` su desfase es solo aviso y no rompe CI.

#### Contrato frente a script, y quién lo invoca

Las reglas que exigen juicio semántico —partir tareas de más de tres ficheros, etiquetar `[HARD]` o `[FAST]`, evaluar si un escenario y su capa `(test: ...)` cubren el requisito— viven en `AGENTS.md`, que `/opsx-propose` hereda al planificar y `openspec-reviewer` audita antes de abrir rama. Todo lo comprobable sin ambigüedad —dependencias `dep:` sin ciclos, vocabulario `(test: unit|integration|e2e|none)`, `APROBADO` en `## Revisiones`, existencia del carril, límites de tamaño/longitud de línea en `AGENTS.md` y `MEMORY.md`, e integridad de `docs/index.md` y `comandos.md`— lo impone `docs-sync.mjs` con código determinista, sin gastar tokens ni depender de la memoria del modelo.

`docs-sync.mjs` no corre en segundo plano; lo invocan tres puntos fijos:

1. **Los comandos del harness**: al abrir (`/coordinar` consulta `--plan`) y al cerrar (`--cierre`, que ejecuta en una sola llamada `--registra` + `--siguiente` + propuesta `pendiente`).
2. **El usuario**: con `/estado` (`--estado`).
3. **El CI**: en cada push y PR (`--check`), bloqueando si falla frontmatter, `stale_after`, trazas de `comandos.md`, marcadores de mutación o los límites duros de caracteres/longitud de línea de `AGENTS.md` y `MEMORY.md` (el desfase de `docs/index.md`, `MEMORY.md` y los límites de líneas solo emiten aviso; los índices se sincronizan automáticamente al cerrar/archivar el cambio).

### `check-secrets.mjs`

Recorre los ficheros de texto y falla si encuentra una credencial, una ruta de usuario o un término de la lista prohibida. Es el gate que impide que el template arrastre datos del proyecto del que salió.

Vive en el sitio y en el template. Un gate de secretos que no corre en CI no protege: conéctalo al workflow de documentación.

```bash
node scripts/check-secrets.mjs   # falla con el hallazgo y su línea
```

La lista pública (`data/forbidden.json`) solo lleva ejemplos. Los términos del proyecto concreto se leen de `~/.config/openspec-software-factory/forbidden.json` (o de `OPENSPEC_FORBIDDEN_FILE`), fuera del repositorio: el gate no publica los datos que vigila.

<a id="worktree-deps"></a>

### `worktree-deps.mjs`

Gestiona el ciclo de vida del carril y los directorios compartidos. `open` comprueba raíz limpia, sincroniza `docs.mainBranch` con `--ff-only` (y empuja automáticamente `main` si solo contiene commits locales de `openspec/changes/<cambio>/`), verifica artefactos aprobados, cruza `> Dominios:` contra otros carriles sin mergear (locales o en `origin`) según `automation.domainCollision`, y retira automáticamente carriles anteriores ya mergeados y limpios; luego crea el worktree, enlaza `worktree.sharedDirs` en modo estricto, indexa CodeGraph si está instalado y hace rollback si algo falla. Al retirar un carril mergeado, una carpeta bloqueada que solo contenga `.codegraph` no aborta el cierre: avisa y se reintenta en el siguiente `open`/`close`. `close <cambio> [bloque]` exige un carril mergeado sin squash, árbol limpio y cero junctions antes de retirar el worktree, borrar la rama local y actualizar la rama principal (sin `<bloque>`, retira todos los carriles mergeados del cambio y es idempotente). `link` y `unlink` enlazan por SHA-256 del lockfile y limpian `.codegraph/`; `--strict` convierte un `SKIP` en fallo. Sus tests corren en CI.

```bash
node scripts/worktree-deps.mjs open <cambio> <bloque>
node scripts/worktree-deps.mjs close <cambio> [bloque]
node scripts/worktree-deps.mjs link paralelo/<cambio>-<bloque>
node scripts/worktree-deps.mjs unlink paralelo/<cambio>-<bloque>
```

### `--plan`

Convierte las tareas y los bloques en algo que una máquina y `openspec-reviewer` pueden consultar:

```json
{
  "bloques": [
    { "numero": 2, "entrega": "edición y archivo de notas", "dominios": ["notes-api", "ui"], "totalTareas": 5, "tareasRevisionBloque": 4, "dependeDeBloques": [1] }
  ],
  "siguientes": [{ "id": "1.2", "bloque": 1, "nivel": "NORMAL" }],
  "avisos": []
}
```

Falla ante ciclos, bloques vacíos o repetidos y **dependencias invertidas** hacia un bloque posterior, y emite `avisos` si falta `> Entrega: … · Dominios: …` o un bloque supera el umbral de carga (>8 tareas o >6 `NORMAL`/`[FAST]`). Responde a «¿qué toca ahora y están bien cortados los bloques?» sin interpretar prosa.

## Los que no van en el template

Las herramientas de diagnóstico personal —medir tiempos, listar tests lentos— no tienen consumidor en CI. Se quedan fuera: un script que nadie ejecuta se pudre.

## Workflows

Los workflows no son scripts: son el esqueleto del CI. Cada proyecto define los suyos; la tabla de patrones y disparadores vive en [Gates → CI](metodo.html#ci).


</details>