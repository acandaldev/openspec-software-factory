# Glosario

<details class="deep-dive">
<summary>Ver el glosario</summary>

<a id="glosario-contenido"></a>

> Los términos que usa la web y el harness, en una sola tabla. Si un documento usa una palabra distinta para lo mismo, es un bug de vocabulario.

| Término | Qué significa |
|---|---|
| **Cambio** | El trabajo completo: propuesta, specs, diseño y tareas. Vive en `openspec/changes/<cambio>/` y se archiva al cerrar. |
| **Bloque** | Una fase entregable del cambio, definida por `## N.` en `tasks.md`. Es la unidad de integración: 1 bloque = 1 worktree = 1 rama = 1 PR. |
| **Carril** | La materialización física del bloque: worktree en `paralelo/<cambio>-<bloque>` y rama `feat/<cambio>-<bloque>`. |
| **Worktree** | La copia de trabajo separada donde vive el carril, para no mezclar el bloque con la rama principal. |
| **Tarea** | Un paso pequeño y observable dentro de un bloque. Un commit por tarea. |
| **Lote** | Varias tareas `NORMAL` o `[FAST]` que se implementan y revisan juntas dentro de un bloque. |
| **Nivel** | `[HARD]`, `NORMAL` o `[FAST]`; decide modelo, tamaño del lote y cadencia de revisión. |
| **Brief** | La instrucción cerrada que el coordinador pasa al implementer: cambio, tarea, nivel, modelo y criterio. |
| **Gate** | Una comprobación obligatoria antes de commitear: build, tests, formato o spec. |
| **Mutación** | Romper el código a propósito para verificar que el test detecta el fallo. |
| **Veredicto** | La decisión del reviewer: `APROBADO` o `CAMBIOS NECESARIOS`. |
| **Hallazgo** | Un problema detectado en revisión, con severidad (`C`, `W`, `S`) y disposición. |
| **Disposición** | Qué se hace con un hallazgo: `corregido`, `Ahora`, `Bloque N`, `Después` o `Fuera`. |
| **Triaje** | La clasificación de lo que no estaba en el plan —hallazgo, bug o petición— antes de tocarlo; si cambia alcance o contrato, decide el usuario. |
| **Delta** | La corrección de una tarea después de un veredicto con hallazgos. |
| **Traza** | El registro de qué se hizo, con qué agente, coste y resultado. |
| **Curador** | El rol que convierte la traza en propuestas para mejorar el harness. |
| **Estado** | La situación de un cambio en `/estado`: `listo`, `mergear`, `esperando`, `aparcado`, `bloqueado`, `completo` o `archivado`. Ver [la tabla de estados](faq.html#tabla-de-estados). |
| **Spec** | El contrato verificable de lo que debe ser verdad; OpenSpec lo organiza en requisitos y escenarios. |
| **Harness** | El conjunto de agentes, permisos, comandos y scripts que ejecutan el método. En la v0.1, OpenCode. |


</details>