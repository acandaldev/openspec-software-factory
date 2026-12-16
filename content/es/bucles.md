# El flujo y dónde para el bucle

El trabajo avanza en cuatro ciclos encadenados:

1. **Diseñar (`/opsx-propose` + `/openspec-review`):** convertir una idea en spec, diseño y bloques de 2–6 tareas. Nadie escribe código hasta que los artefactos estén en `APROBADO` y no queden hallazgos «Ahora» pendientes; con correcciones esperando re-revisión, `/estado` recomienda `/openspec-review`.
2. **Construir y revisar (`/coordinar <cambio> <bloque>`):** abre un worktree aislado (`feat/<cambio>-<bloque>`), consulta `docs-sync --decide` para elegir el lote y modelo, delega en `implementer` y pasa el código por `reviewer` sobre una copia congelada.
3. **Integrar (PR + merge commit):** el bloque sale con CI verde y una PR revisada hacia `main`. `main` recibe merges sin desplegar; el despliegue a pre se lanza una vez al cerrar el cambio completo.
4. **Aprender y archivar (`/curar` + `/opsx-archive`):** convierte hallazgos repetibles en reglas aprobadas por ti, retira el carril mergeado y actualiza las specs vivas.

### Dos marchas

- **Cambio completo con OpenSpec:** propuesta, revisión de artefactos, bloques en carriles aislados, revisión y curaduría. Es la marcha para features, cambios de contrato, esquema o migraciones.
- **Marcha rápida (`/coordinar --fix <tema> "<descripción>"`):** para ajustes o bugs de ≤2 ficheros de producción sin cambio de esquema, migración ni contrato público. Usa la rama `fix/<tema>` y el worktree `paralelo/fix-<tema>`, implementa, revisa con `/revisar` y prepara la PR sin abrir un cambio OpenSpec. Si el arreglo crece o toca contrato, se para y se propone un cambio OpenSpec.

### Dónde se detiene `/coordinar`

El coordinador encadena las tareas listas de un bloque sin preguntarte en cada paso, pero **siempre para** en estos casos:

- **Fallo repetido:** 2 rondas seguidas con la misma `Review-Causa` o 3 rondas totales en `CAMBIOS NECESARIOS`.
- **Puerta de autonomía:** cuando `harness.config.json → automation` tiene en `"ask"` o `true` la acción que toca (`openPr`, `merge`, `pauseAfterHard`, `ambiguity` o `domainCollision`).
- **Puerta de artefactos:** un hallazgo «Ahora» sin corregir deja la consulta en `COMANDO: —`; si las correcciones esperan re-revisión, `/estado` recomienda `/openspec-review` y no se abre carril, ni se implementa ni se archiva, y solo el límite de rondas devuelve `COMANDO: —`. Los hallazgos «Bloque N», «Después» o «Fuera» no paran el bucle.
- **Bloqueo técnico:** CI en rojo, árbol sucio, colisión de `Dominios` con otro carril abierto o hallazgo fuera del plan.
- **Orden humana:** un «para» detiene la ejecución al instante.
