# Gates y calidad

Un cambio no avanza por confianza, sino por puertas automáticas y verificables:

| Puerta | Cuándo corre | Qué garantiza |
|---|---|---|
| **Revisión de artefactos** (`/openspec-review`) | Antes de abrir el primer carril | Cada requisito de la spec tiene escenario y tarea; `worktree-deps open` bloquea si no está `APROBADO`, si quedan hallazgos «Ahora» pendientes o si hay correcciones pendientes de re-revisión. |
| **Gates locales por tarea** | Antes de cada commit del `implementer` | Compilación, tests filtrados, formato y capa de prueba acordada (`test: unit\|integration\|e2e\|none`). |
| **Revisión independiente** (`reviewer`) | Por tarea en `[HARD]` y por bloque en NORMAL/`[FAST]` | Cobertura real de escenarios, pruebas de mutación en lógica crítica y trailers de trazabilidad en git. |
| **CI en Pull Request** | Al empujar la rama del bloque | Suite completa, `docs-sync --check`, `check-secrets` y reglas de formato del repo. |
| **Verificación externa** | Tras desplegar a pre, al cerrar el carril | Las tareas `(externa)` (con `test: none` y dueño) no las ejecuta el `implementer`: `docs-sync` las excluye de `siguientes`, `--decide` devuelve `external-pending` y `--estado` no propone `/coordinar` ni `/opsx-archive` hasta que estén `[x]`. |
| **Despliegue de pre** | Una vez al cerrar el carril completo | `main` recibe merges sin desplegar; pre se valida de golpe al terminar el cambio. |

La traza es también un gate: el `Resultado` de una tarea registra la salida literal de lo ejecutado; una deuda preexistente se anota como tal y no se omite.

### Hallazgos de artefactos

`/openspec-review` deja sus hallazgos en `## Hallazgos` con una disposición: «Ahora», «Bloque N», «Después» o «Fuera». La puerta de artefactos solo cede con la revisión aprobada **y** sin «Ahora» abiertos ni correcciones pendientes de re-revisión; los hallazgos «Bloque N», «Después» y «Fuera» no la bloquean.

<details class="deep-dive">
<summary>Ver combinaciones y detalles de la puerta de artefactos</summary>

- Con `APROBADO` pero un hallazgo «Ahora» sin corregir, `/estado` responde `COMANDO: —`, identifica el hallazgo y explica que faltan correcciones; `--decide` no propone abrir carril, implementar ni archivar.
- Si las correcciones ya están hechas y esperan re-revisión, `/estado` recomienda `/openspec-review` y `--decide` sigue frenado. Excepción: cuando el contador de rondas (tercera ronda o dos causas repetidas fuera de `artefactos`) ya exige decisión humana, humano y decisor muestran `COMANDO: —` con ese motivo.
- Cuando la re-revisión aprueba y registra el cierre, el cambio recupera la siguiente acción que le toque.
- Sin aprobación o con `CAMBIOS NECESARIOS` y ningún «Ahora» pendiente, se mantiene la puerta de revisión de siempre: no se implementa ni se archiva.
- Los hallazgos «Bloque N», «Después» o «Fuera», y los de implementación, no bloquean la puerta de artefactos; las demás puertas siguen aplicándose.
- Si coinciden un «Ahora» sin corregir y una revisión ausente o en `CAMBIOS NECESARIOS`, manda la corrección: `/estado` muestra `COMANDO: —` con los identificadores y `--decide` se detiene sin proponer revisar antes de corregir.

</details>

Las reglas detalladas de auditoría (mutaciones de omisión, entregas asíncronas y trailers obligatorios) están documentadas en la [Referencia técnica]({{repo}}/blob/main/docs/referencia-tecnica.md#reglas-finas-de-auditoria-openspec-reviewer-y-reviewer).
