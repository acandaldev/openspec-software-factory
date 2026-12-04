// Movimiento ligero sin dependencias: barra de lectura, apariciones suaves,
// diagramas SVG y TOC activo. Respeta prefers-reduced-motion.
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  document.documentElement.classList.add("js");

  // 1. Barra de progreso de lectura.
  const progress = document.querySelector(".progress");
  if (progress) {
    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true },
    );
    updateProgress();
  }

  // 2. Aparición de secciones y bloques al entrar en viewport.
  const revealTargets = [];
  for (const el of document.querySelectorAll("[data-reveal]")) {
    const parentDetails = el.closest("details");
    if (parentDetails && parentDetails !== el) continue;
    revealTargets.push(el);
  }
  if ("IntersectionObserver" in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    for (const el of revealTargets) observer.observe(el);
  } else {
    for (const el of revealTargets) el.classList.add("is-visible");
  }

  // 3. Diagramas SVG: trazado de líneas (.draw), estado de gate y punto en flujo.
  for (const svg of document.querySelectorAll("main svg.diagram")) {
    if (svg.closest("details")) continue;
    const paths = svg.querySelectorAll(".draw");
    for (const p of paths) {
      p.style.strokeDasharray = "1";
      p.style.strokeDashoffset = "1";
    }
    const startDiagram = () => {
      paths.forEach((p, idx) => {
        p.style.transition = `stroke-dashoffset 0.9s ease ${idx * 0.07}s`;
        p.style.strokeDashoffset = "0";
      });
      const gate = svg.querySelector(".gate-state");
      if (gate) {
        setTimeout(() => {
          gate.style.transition = "fill 0.35s ease";
          gate.style.fill = "#f87171";
        }, 700);
        setTimeout(() => {
          gate.style.fill = "#6ee7a8";
        }, 1400);
      }
      const flow = svg.querySelector("path[id^='task-flow']");
      const dot = svg.querySelector("circle[id^='task-dot']");
      if (flow && dot && typeof flow.getTotalLength === "function") {
        const len = flow.getTotalLength();
        const duration = 8000;
        let start = null;
        const tick = (ts) => {
          if (start === null) start = ts;
          const t = ((ts - start) % duration) / duration;
          const pt = flow.getPointAtLength(t * len);
          dot.setAttribute("cx", String(pt.x));
          dot.setAttribute("cy", String(pt.y));
          dot.setAttribute("opacity", "1");
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    };
    if ("IntersectionObserver" in window) {
      const svgObs = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          startDiagram();
          svgObs.disconnect();
        },
        { rootMargin: "0px 0px -15% 0px", threshold: 0.05 },
      );
      svgObs.observe(svg);
    } else {
      startDiagram();
    }
  }

  // 4. TOC activo según la sección visible.
  const headings = [...document.querySelectorAll("main h2[id]")];
  if ("IntersectionObserver" in window && headings.length) {
    const tocLinks = [...document.querySelectorAll(".toc a[href^='#'], .toc-mobile a[href^='#']")];
    const setActive = (id) => {
      for (const link of tocLinks) {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      }
    };
    const tocObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-90px 0px -70% 0px", threshold: 0 },
    );
    for (const h of headings) tocObs.observe(h);
  }
})();
