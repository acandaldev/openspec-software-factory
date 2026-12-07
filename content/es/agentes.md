# Roles y modelos por nivel

La sesión principal nunca programa ni se revisa a sí misma: coordina y lanza subagentes con permisos mínimos.

| Rol | Qué hace | Qué NO puede hacer |
|---|---|---|
| **Coordinador** (`/coordinar`) | Abre el carril, lee `docs-sync --decide`, redacta briefs y lanza gates. | No implementa código ni edita la revisión. |
| **`openspec-reviewer`** | Audita coherencia entre proposal, specs, design y tasks antes de codificar. | Solo lectura: no toca código ni specs. |
| **`implementer`** | Implementa un lote de tareas, pasa tests y hace commit con trailers. | No empuja, no mergea y no puede editar `AGENTS.md` ni `.opencode/`. |
| **`reviewer`** | Audita los commits en una copia congelada contra la spec, tests y mutación. | No modifica la rama; emite `APROBADO` o `CAMBIOS NECESARIOS`. |

### Modelos por dificultad

Cada tarea en `tasks.md` marca su nivel para ajustar potencia y coste:

| Nivel | Tamaño del lote | Revisión | Modelo recomendado |
|---|---|---|---|
| **`[HARD]`** | 1 a 1 | Inmediata tras cada tarea | Modelo más potente para implementar y revisar. |
| **NORMAL** | Lotes de 1–3 | Al cerrar el bloque *(y tras el primer lote del carril)* | Modelo equilibrado para implementar; rápido para revisar. |
| **`[FAST]`** | Lotes de 3–5 | Al cerrar el bloque | Modelo rápido para ambos. |

Los modelos exactos se eligen con `node bootstrap.mjs` y el coordinador comprueba siempre que el revisor haya corrido con el modelo exigido.
