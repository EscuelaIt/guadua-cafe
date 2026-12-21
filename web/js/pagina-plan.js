// Página de un plan: abre la ficha del café en un panel y enseña la barra de compra en móvil.
(() => {
  document.addEventListener('click', (e) => {
    const ver = e.target.closest('[data-ficha]');
    if (ver && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      const panel = document.getElementById(`ficha-${ver.dataset.ficha}`);
      if (!panel) return;
      e.preventDefault();
      panel.showModal();
      return;
    }
    // Cerrar con el aspa o pulsando fuera del panel (Escape ya lo hace el navegador)
    const ficha = e.target.closest('dialog');
    if (ficha && (e.target === ficha || e.target.closest('[data-cerrar]'))) ficha.close();
  });

  // La barra solo aparece cuando no se ve ningún botón de compra de la página. El pie también la esconde, para no taparlo.
  const barra = document.querySelector('[data-barra]');
  const visibles = new Set();
  const observador = new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) visibles[isIntersecting ? 'add' : 'delete'](target);
    const enseñar = visibles.size === 0;
    barra.classList.toggle('es-visible', enseñar);
    barra.inert = !enseñar;
  });
  for (const zona of document.querySelectorAll('[data-compra], .pie')) observador.observe(zona);
})();
