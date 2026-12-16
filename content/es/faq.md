# Preguntas frecuentes

<!-- TOC -->

## ¿Qué comando uso en cada momento?

| Quiero… | Comando |
|---|---|
| Saber en qué punto estoy y qué toca ahora | `/estado` |
| Proponer una feature o cambio nuevo | `/opsx-propose "<descripción>"` |
| Validar spec, diseño y tareas antes de programar | `/openspec-review <cambio>` |
| Ejecutar un bloque entero (o una tarea concreta) | `/coordinar <cambio> <bloque>` *(o `<tarea>`)* |
| Arreglo o bug pequeño (≤2 ficheros, sin cambio de contrato) | `/coordinar --fix <tema> "<descripción>"` |
| Lanzar solo una revisión manual | `/revisar <cambio> <alcance>` |
| Extraer aprendizajes al cerrar un cambio | `/curar <cambio>` |
| Archivar el cambio y actualizar specs vivas | `/opsx-archive <cambio>` |

## ¿Cómo leer `/estado`?

`/estado` lee git, `tasks.md` y GitHub (`gh`) a **cero tokens**:

- **Desde `main`:** ves todos los cambios y carriles activos (incluyendo ramas empujadas en `origin` por otros compañeros).
- **Desde un worktree de bloque:** se enfoca automáticamente solo en **tu carril** para no mezclar ruido, y lista el resto resumido en `OTROS CARRILES`.
- **Cuando queda una acción ejecutable:** el pie muestra **`COMANDO:`** con el comando exacto. La línea **`SIGUIENTE:`** se reserva para la salida de `--siguiente`.
- **Cuando solo resta una verificación humana o externa:** muestra **`COMANDO: —`** y el **`MOTIVO`** lo explica. Un merge no despliega por sí solo.

El estado separa el **resultado** (qué queda por hacer) de la **ubicación** (dónde estás): la ficha humana usa la rama y el JSON expone `current.worktree`. Tener la carpeta abierta no equivale a trabajo pendiente, ni haber mergeado significa que ya esté desplegado.

`/estado` invoca el motor del árbol principal con `--canonical-status`, conservando tu `cwd` y tus flags, para que una copia antigua de un worktree no interprete el estado con reglas desfasadas. La **ejecución directa** `node scripts/docs-sync.mjs --estado` sigue siendo local y sirve para probar una copia en desarrollo.

Si la principal local va por detrás de `origin`, la consulta canónica se detiene con `stale-main` y `COMANDO: —` en vez de decidir con datos viejos; `--json` añade `freshness` de forma aditiva.

Las tareas `(externa)` se verifican **tras desplegar** y `--decide` devuelve `external-pending` sin proponer otro `/coordinar`.

*(Si quieres ver todos los carriles desde dentro de un worktree, usa `node scripts/docs-sync.mjs --estado --all`.)*

## ¿Qué pasa si el `reviewer` rechaza una tarea o un bloque?

El `reviewer` devuelve `CAMBIOS NECESARIOS` con los hallazgos y una causa (`Review-Causa`). `/coordinar` reabre automáticamente las tareas afectadas, le pasa el diagnóstico al `implementer` y vuelve a revisar.

Para evitar bucles infinitos:
- Si fallan **2 rondas seguidas con la misma `Review-Causa`**, el bucle pasa a estado `bloqueado` y te pide criterio.
- El tope absoluto son **3 rondas**.

## ¿Qué diferencia hay entre `/coordinar notas 1` y `/coordinar notas 1.1`?

- **`/coordinar notas 1`** ejecuta el **bloque entero**: abre el carril, encadena las tareas listas en lotes según su dificultad, revisa y prepara la PR.
- **`/coordinar notas 1.1`** ejecuta **solo esa tarea** y se detiene al terminarla (útil si quieres supervisar una pieza crítica paso a paso).

## ¿Cómo decide `/coordinar` el siguiente lote y modelo?

No improvisa: ejecuta `node scripts/docs-sync.mjs --decide`, un script determinista que inspecciona git y `tasks.md` y devuelve el JSON exacto con la acción (`review`, `implement` o `noop`, entre otras), las tareas del lote y el modelo configurado en `harness.config.json`. Para una tarea suelta usa `--decide --task <id>`: acota el lote a esa tarea o devuelve `task-blocked`, `wrong-lane`, `task-done` o `verify-external` sin que el coordinador filtre la lista en prosa. Las tareas `(externa)` no entran en el lote: se verifican tras desplegar y `--decide` devuelve `external-pending` con `action: "verify-external"` sin proponer `/coordinar`.

## ¿Pueden trabajar 2–4 personas a la vez?

Sí, siempre con **un dueño por bloque**. Cambios independientes corren en paralelo en ramas y PRs separadas. Al abrir un carril, `worktree-deps open` comprueba `> Dominios:` contra los carriles abiertos en local y en `origin` para avisarte o frenar antes de que dos PRs choquen.

## ¿Cómo meto un arreglo urgente fuera de plan o detengo el bucle?

- **Para parar:** escribe «para» en cualquier momento; el coordinador se detiene de inmediato.
- **Para una urgencia o bug pequeño (≤2 ficheros sin cambio de contrato):** usa la marcha rápida `/coordinar --fix <tema> "<descripción>"`. Abre `fix/<tema>` y `paralelo/fix-<tema>`, implementa, revisa con `/revisar fix/<tema>` y prepara la PR sin tocar el cambio OpenSpec en curso. Si el arreglo crece, páralo y propón un cambio OpenSpec.

## ¿Qué hago si al programar descubro que la spec tenía un hueco o estaba equivocada?

Para el bucle, ajusta `specs/` y `tasks.md` del cambio para cerrar el hueco o corregir el error, pasa `/openspec-review` sobre el cambio actualizado y retoma `/coordinar` con el plan revisado. Si el ajuste cambia el alcance o un contrato, decide primero el usuario con el triaje de `AGENTS.md`.

¿Buscas flags de scripts, esquemas JSON o reglas internas? Consulta la [Referencia técnica en GitHub]({{repo}}/blob/main/docs/referencia-tecnica.md).
