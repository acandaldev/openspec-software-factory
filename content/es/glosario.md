<a id="glosario-contenido"></a>

# Glosario rápido

| Término | Significado |
|---|---|
| **Cambio** | Una feature o mejora con su carpeta en `openspec/changes/<cambio>/`. |
| **Bloque** | Grupo de 2–6 tareas que deja `main` verde y sale en una sola PR (`feat/<cambio>-<bloque>`). |
| **Carril** | El worktree aislado (`paralelo/<cambio>-<bloque>`) donde se ejecuta un bloque sin ensuciar `main`. |
| **`Dominios`** | Áreas declaradas en cada bloque (`> Dominios: api, auth`) para detectar si dos carriles se pisan. |
| **Gate** | Comprobación automática o revisión obligatoria que bloquea el avance si falla. |
| **Trailers** | Metadatos al final del mensaje de commit (`Brief-*`, `Review-*`) que dan trazabilidad sin panel externo. |
| **`automation`** | Bloque de `harness.config.json` con los 5 interruptores que fijan cuándo el agente pregunta o avanza solo. |
| **`mergeado` / `bloqueado`** | Estados de `/estado`: el primero indica que el carril ya entró en `main` y toca cerrarlo; el segundo, que se alcanzó un tope de seguridad (CI rojo, 2 rondas con misma causa o 3 rondas totales). |
