# Qué añade la fábrica a OpenSpec

<details class="deep-dive">
<summary>Ver la comparación</summary>

<a id="comparativa-contenido"></a>

OpenSpec ya resuelve la especificación: propuesta, requisitos, escenarios y tareas. La fábrica no compite con eso; lo ejecuta. Esta sección separa lo que aporta cada capa, sin vender humo.

## Comparación honesta

| Capacidad | OpenSpec | Fábrica |
|---|---|---|
| Requisitos y escenarios | ✅ | ✅ (los usa) |
| Tareas con dependencias | ✅ | ✅ (las consulta) |
| Delegación en subagentes | — | ✅ |
| Brief cerrado por tarea | — | ✅ |
| Gates de build, test y formato | — | ✅ |
| Mutación como prueba del test | — | ✅ |
| Traza con agente, coste y resultado | — | ✅ |
| Brief y veredicto en el commit | — | ✅ |
| Revisión por rango de commits | — | ✅ |
| Registro de decisiones y curador | — | ✅ |
| Harness OpenCode (subagentes y permisos) | — | ✅ ([adaptador v0.1](adopcion.html#adaptador-opencode)) |
| Adaptadores para otros harness | — | previsto, fuera del alcance actual |
| Archivo del cambio | ✅ | ✅ |

## Por qué no bastan `/opsx-apply` ni `/opsx-verify`

- **`/opsx-apply` trabaja en una sola sesión continua.** Recorre `tasks.md` de principio a fin arrastrando el contexto de las tareas anteriores, marca `[x]` sin exigir compilación ni tests previos, no deja un commit trazable por entrega y usa el mismo modelo para un ajuste menor (`[FAST]`) que para una ruta crítica (`[HARD]`).
- **`/opsx-verify` es consultivo y estático.** Su propia especificación lo define como *advisory*: busca coincidencias en el código por lectura, sin compilar, sin ejecutar tests y sin comprobar con mutaciones si un test detecta fallos reales. Además actúa al final, cuando el código ya se escribió, y no audita el plan antes de empezar.
- **En OpenSpec los encabezados `## N.` son decorativos.** OpenSpec trata el cambio como una lista plana. La fábrica convierte cada bloque `## N.` en la unidad real de integración (`1 bloque = 1 worktree = 1 rama = 1 PR`), evitando PRs masivas y permitiendo avanzar **cambios independientes** en paralelo sin pisarse; los bloques de un mismo cambio se integran en serie, uno por PR.

## Qué añade cada pieza

- **El brief** convierte una tarea en un contrato verificable: ficheros, criterio y modelo.
- **Los gates** convierten «está hecho» en evidencia reproducible.
- **La mutación** convierte un test verde en un test que prueba algo.
- **La traza** convierte el trabajo en datos: qué costó, qué falló y por qué.
- **El curador** convierte los datos en reglas para la siguiente pasada.
- **El [harness de OpenCode](adopcion.html#adaptador-opencode)** hace ejecutable el método: subagentes, permisos y comandos nativos. Los adaptadores para otros asistentes quedan como extensión documentada, no como promesa de la versión actual.

## Lo que no promete

> No es un benchmark. No hay una métrica independiente que diga que este método es mejor. Hay evidencia local: gates que se ejecutan, mutaciones que fallan y un registro con fecha y commit.
>
> No elimina la revisión humana. La concentra en las puertas que importan.
>
> No funciona sin especificación. Un agente sin contrato ejecuta rápido lo que no debe.

## De dónde viene

La arquitectura de cuatro piezas —contexto, agente, traza y curador— aparece en la industria con distintos nombres. Este método la aplica a un proyecto real con OpenSpec como contrato, subagentes como ejecutores y git como trazabilidad.

- **Software factory**: la tesis de que el equipo construye el sistema que escribe el software, no el software línea a línea.
- **Factory loop**: en 2026, [Tomasz Tunguz](https://tomtunguz.com/what-kind-of-factory-will-you-build/) describe la misma secuencia —contexto, agente, traza y curador— aplicada a código y a conocimiento. Es una convergencia de arquitectura, no una validación empírica: el propio artículo advierte que no incluye benchmark.
- **LLM Wiki**: la idea de que el conocimiento se compila una vez y se mantiene, en vez de re-derivarse en cada consulta. Aquí inspira una **capa opcional**, no el núcleo del template.
- **Meta-harness**: la idea de que el harness se instala con un plan visible y se puede auditar.

La diferencia es el punto de partida: aquí el contrato es OpenSpec y el objetivo es que el agente lo ejecute sin perder la evidencia.


</details>