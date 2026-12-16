# Operación diaria y mantenimiento

Para que el método no se pudra con los meses, tres mecanismos mantienen el repositorio limpio casi sin intervención manual:

- **Memoria viva, no arqueología.** `MEMORY.md` guarda solo el estado operativo actual (~60 líneas, validado con límite duro en CI). `docs/index.md` se regenera automáticamente en `main` al cerrar o archivar cambios.
- **Tres scripts deterministas (0 tokens):**
  - `scripts/docs-sync.mjs`: entrypoint de `/estado`, el plan de tareas (`--plan`), la siguiente acción exacta (`--decide`/`--decide --task <id>`) y los checks de integridad (`--check`); la lógica vive en módulos internos `docs-sync-*.mjs`.
  - `scripts/worktree-deps.mjs`: abre y cierra los worktrees de cada bloque, comprueba colisiones de `Dominios` y enlaza dependencias compartidas.
  - `scripts/check-secrets.mjs`: impide que credenciales o datos privados entren en git; en repos Git usa `git ls-files` (o `--staged`), escanea cualquier fichero de texto (incluido `.env*`) y respeta `.gitignore`.
- **Hooks opcionales de Git.** `npm run hooks` instala `pre-commit` (secretos de lo preparado + `docs-sync --check`) y `commit-msg` (valida trailers `Brief-*`/`Review-*` en el último párrafo cuando el mensaje los usa). No se instalan solos; se omiten en worktrees sin `scripts/run-hook.mjs`, se retiran con `node scripts/install-hooks.mjs --remove` y se pueden saltar con `git commit --no-verify`. Los shims POSIX delegan en Node (`scripts/run-hook.mjs`).
- **Mejora continua con `/curar`.** Al cerrar un cambio, lee las incidencias y rondas de revisión y propone mejoras concretas para `docs/harness.md`. **Nunca modifica una regla sin tu aprobación explícita.**

**Estado canónico y verificaciones externas.** `/estado` usa el adaptador canónico: lanza el motor del árbol principal con `--canonical-status` y conserva tu `cwd` y tus flags, mientras que la ejecución directa `node scripts/docs-sync.mjs --estado` sigue siendo local para probar una copia. Cuando solo queda una verificación humana o externa, muestra `COMANDO: —` y el `MOTIVO` lo explica; las tareas `(externa)` se comprueban tras el despliegue y `--decide` devuelve `external-pending` sin proponer otro `/coordinar`. Un merge no despliega por sí solo.

Si la principal local del árbol principal va por detrás de `origin/<rama principal>`, `/estado` no evalúa el estado con datos viejos: muestra `COMANDO: —` y el `MOTIVO` con `principal local desfasada…; ejecuta git pull --ff-only en el árbol principal`; en `--json` añade `freshness: { state: "stale-main", behind, remote }` de forma aditiva. Sin `--fetch` la comprobación refleja el último fetch; no hay fetch implícito.

Todos los flags de CLI, esquemas JSON de `--decide` y detalles internos viven en la [Referencia técnica en GitHub]({{repo}}/blob/main/docs/referencia-tecnica.md).
