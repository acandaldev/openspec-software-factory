// Abre los <details> que contienen el ancla de destino y vuelve a hacer scroll.
// Así los enlaces profundos a contenido plegado no aterrizan en una sección cerrada.
(() => {
  const openTarget = () => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;

    let node = target;
    while (node) {
      if (node.tagName === "DETAILS" && !node.open) node.open = true;
      node = node.parentElement;
    }

    const scrollToTarget = () => {
      const top = target.getBoundingClientRect().top + window.scrollY - 92;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: Math.max(0, Math.min(top, max)) });
    };
    requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", openTarget, { once: true });
  } else {
    openTarget();
  }
  window.addEventListener("hashchange", openTarget);
})();
