<a id="comparativa-contenido"></a>

# Qué añade a OpenSpec

OpenSpec aporta las especificaciones (`proposal`, `specs`, `design`, `tasks`). La fábrica añade todo lo necesario para ejecutarlas en producción sin perder trazabilidad:

| Capacidad | OpenSpec solo | OpenSpec Software Factory |
|---|---|---|
| Specs y tareas antes del código | Sí | Sí + puerta obligatoria `/openspec-review` |
| Aislamiento por bloque (worktrees) | No | Automático (`worktree-deps`) + detección de colisiones de `Dominios` |
| Separación implementador / revisor | No | Subagentes distintos con modelos por dificultad y copia congelada |
| Motor determinista de estado y decisión | No | `/estado` y `docs-sync --decide` (0 tokens, acotado por carril) |
| Autonomía configurable | No | 5 interruptores en `harness.config.json → automation` |
| Aprendizaje tras cada cambio | No | `/curar` propone reglas a partir de la traza real |
