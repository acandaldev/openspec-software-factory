# Operación diaria y mantenimiento

Para que el método no se pudra con los meses, tres mecanismos mantienen el repositorio limpio casi sin intervención manual:

- **Memoria viva, no arqueología.** `MEMORY.md` guarda solo el estado operativo actual (~60 líneas, validado con límite duro en CI). `docs/index.md` se regenera automáticamente en `main` al cerrar o archivar cambios.
- **Tres scripts deterministas (0 tokens):**
  - `scripts/docs-sync.mjs`: calcula `/estado`, el plan de tareas (`--plan`), la siguiente acción exacta (`--decide`) y los checks de integridad (`--check`).
  - `scripts/worktree-deps.mjs`: abre y cierra los worktrees de cada bloque, comprueba colisiones de `Dominios` y enlaza dependencias compartidas.
  - `scripts/check-secrets.mjs`: impide que credenciales o datos privados entren en git.
- **Mejora continua con `/curar`.** Al cerrar un cambio, lee las incidencias y rondas de revisión y propone mejoras concretas para `docs/harness.md`. **Nunca modifica una regla sin tu aprobación explícita.**

Todos los flags de CLI, esquemas JSON de `--decide` y detalles internos viven en la [Referencia técnica en GitHub]({{repo}}/blob/main/docs/referencia-tecnica.md).
