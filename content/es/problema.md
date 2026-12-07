# El problema

Pedirle a un agente que programe «una feature» suele fallar por cuatro razones previsibles:

- **Código sin contrato.** El agente rellena las dudas inventando requisitos que nadie pidió.
- **Autocorrección ciega.** El mismo modelo que escribe el código decide que «ya está listo» y se salta bordes.
- **Pérdida de contexto.** Al abrir una sesión nueva o trabajar varios a la vez, se pierden decisiones y hay que volver a explicar el repo.
- **Reglas que se pudren.** Las lecciones aprendidas se quedan en el chat y el mismo fallo se repite dos semanas después.

OpenSpec resuelve el primer punto (especificaciones antes del código). Esta fábrica añade lo que falta: ejecución aislada, revisión independiente con pruebas, estado determinista en git y mejora continua con `/curar`.
