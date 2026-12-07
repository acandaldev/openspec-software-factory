<p class="hero-badge"><a href="{{repo}}"><span class="dot"></span> Template v0.1 · OpenCode</a></p>

# De la especificación a la PR revisada, sin perder el control

[OpenSpec](https://github.com/Fission-AI/OpenSpec) define **qué** debe ser verdad. **OpenSpec Software Factory** añade el sistema de producción: revisa el plan antes de picar código, ejecuta cada bloque en una rama aislada con subagentes y pasa una revisión independiente con tests antes de abrir la PR.

<div class="story">
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/></svg>
    <span class="story-label">Spec</span>
    <strong>Plan revisado antes del código</strong>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>
    <span class="story-label">Bloque</span>
    <strong>Rama aislada, brief y gates</strong>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>
    <span class="story-label">Revisión</span>
    <strong>Otro modelo audita y deja traza</strong>
  </div>
  <div class="story-arrow" aria-hidden="true">→</div>
  <div class="story-step">
    <svg class="story-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/><path d="M11 6h9M11 12h9M11 18h9"/></svg>
    <span class="story-label">PR verde</span>
    <strong>Lista para mergear a main</strong>
  </div>
  <p class="story-loop"><span aria-hidden="true">↺</span> Al cerrar el cambio, <code>/curar</code> convierte los fallos reales en reglas.</p>
</div>

## Por qué funciona

- **El que programa no se corrige a sí mismo.** Un subagente implementa en una rama aislada y otro distinto revisa contra la spec, los tests y la mutación antes de la PR.
- **Autonomía bajo tus reglas.** Cinco interruptores en `harness.config.json` deciden cuándo el agente avanza solo y cuándo pregunta (abrir PR, mergear, pausar tras tareas difíciles o frenar colisiones).
- **GPS instantáneo a cero tokens.** `/estado` lee git y tu plan y te dice en qué punto estás y cuál es el siguiente comando exacto.

<p class="section-kicker">Empieza aquí</p>
<p class="section-title">El flujo completo en 5 comandos</p>

1. **Crea tu repo** desde [el template en GitHub]({{repo}}) (o cópialo en un proyecto existente).
2. **Inicializa y configura** en 5 minutos: `openspec init` y `node bootstrap.mjs`.
3. **Ejecuta tu primer cambio** en OpenCode:

```bash
# 1. Define qué construir y genera el plan
/opsx-propose "notas con etiquetas"

# 2. Valida la spec y las tareas antes de escribir código
/openspec-review notas

# 3. Ejecuta el bloque completo (crea rama, implementa, revisa y prepara PR)
/coordinar notas 1

# 4. Revisa y mergea la PR en GitHub

# 5. Cierra el cambio y aprende de lo ocurrido
/curar notas
/opsx-archive notas
```

<p class="actions"><a class="cta" href="ejemplo.html">Ver ejemplo en 5 min</a><a class="cta ghost" href="adopcion.html">Empezar ahora</a><a class="cta ghost" href="metodo.html">Cómo funciona</a></p>
<p class="actions-note">¿Te pierdes en algún paso? Ejecuta <a href="faq.html#como-leer-estado"><code>/estado</code></a> en cualquier momento y te dirá qué toca.</p>
