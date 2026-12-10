# Gates y calidad

Un cambio no avanza por confianza, sino por puertas automáticas y verificables:

| Puerta | Cuándo corre | Qué garantiza |
|---|---|---|
| **Revisión de artefactos** (`/openspec-review`) | Antes de abrir el primer carril | Cada requisito de la spec tiene escenario y tarea; `worktree-deps open` bloquea si no está `APROBADO`. |
| **Gates locales por tarea** | Antes de cada commit del `implementer` | Compilación, tests filtrados, formato y capa de prueba acordada (`test: unit\|integration\|e2e\|none`). |
| **Revisión independiente** (`reviewer`) | Por tarea en `[HARD]` y por bloque en NORMAL/`[FAST]` | Cobertura real de escenarios, pruebas de mutación en lógica crítica y trailers de trazabilidad en git. |
| **CI en Pull Request** | Al empujar la rama del bloque | Suite completa, `docs-sync --check`, `check-secrets` y reglas de formato del repo. |
| **Verificación externa** | Tras desplegar a pre, al cerrar el carril | Las tareas `(externa)` (con `test: none` y dueño) no las ejecuta el `implementer`: `docs-sync` las excluye de `siguientes`, `--decide` devuelve `external-pending` y `--estado` no propone `/coordinar` ni `/opsx-archive` hasta que estén `[x]`. |
| **Despliegue de pre** | Una vez al cerrar el carril completo | `main` recibe merges sin desplegar; pre se valida de golpe al terminar el cambio. |

La traza es también un gate: el `Resultado` de una tarea registra la salida literal de lo ejecutado; una deuda preexistente se anota como tal y no se omite.

Las reglas detalladas de auditoría (mutaciones de omisión, entregas asíncronas y trailers obligatorios) están documentadas en la [Referencia técnica]({{repo}}/blob/main/docs/referencia-tecnica.md#reglas-finas-de-auditoria-openspec-reviewer-y-reviewer).
