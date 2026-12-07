# Las cuatro piezas

| Pieza | Dónde vive | Para qué sirve |
|---|---|---|
| **Especificaciones y plan** | `openspec/changes/<cambio>/` | Define qué debe ser verdad (`specs/`), cómo encaja (`design.md`) y el orden de bloques y tareas (`tasks.md`). |
| **Contrato y memoria** | `AGENTS.md` y `MEMORY.md` | Reglas del repo, modelos por nivel y estado operativo vivo (~60 líneas, nunca historial infinito). |
| **Subagentes con roles** | `.opencode/agents/` | Separan diseñar, programar y revisar con modelos y permisos distintos. |
| **Scripts deterministas** | `scripts/` (`docs-sync`, `worktree-deps`, `check-secrets`) | Abren y limpian worktrees, calculan el siguiente paso a 0 tokens y validan límites y secretos. |
