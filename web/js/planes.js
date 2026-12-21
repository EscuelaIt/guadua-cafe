// Paso 1 de 3: elige plan. Marca el plan elegido, abre las fichas y recomienda un plan.
(() => {
  const tarjetas = [...document.querySelectorAll('[data-plan]')];
  const parametros = new URLSearchParams(location.search);

  // Si se vuelve para cambiar de plan, la molienda y los extras ya elegidos siguen adelante con el enlace
  for (const a of document.querySelectorAll('[data-elegir]')) {
    const datos = new URLSearchParams(parametros);
    datos.delete('ficha');
    datos.set('plan', a.dataset.elegir);
    a.href = `molienda.html?${datos}`;
  }

  // Solo hay un botón terracota en las tarjetas: el del plan elegido o, si no hay ninguno, el de Descubre.
  function marcar(plan) {
    const elegida = tarjetas.find((t) => t.dataset.plan === plan);
    if (!elegida) return null;
    for (const t of tarjetas) {
      const es = t === elegida;
      t.classList.toggle('es-elegido', es);
      t.querySelector('.plan__marca').hidden = !es;
      const boton = t.querySelector('.boton');
      boton.classList.toggle('boton--principal', es);
      boton.classList.toggle('boton--secundario', !es);
    }
    return elegida;
  }

  // Detalle de las tarjetas. Si están en columnas se abren todas a la vez, para poder comparar; apiladas, solo la que se pulsa.
  const rejilla = document.querySelector('.rejilla-planes');
  const enColumnas = () => getComputedStyle(rejilla).gridTemplateColumns.split(' ').length > 1;
  function desplegar(tarjeta, abrir) {
    for (const t of enColumnas() ? tarjetas : [tarjeta]) {
      t.classList.toggle('es-abierto', abrir);
      const boton = t.querySelector('[data-detalle]');
      boton.setAttribute('aria-expanded', abrir);
      boton.querySelector('[data-detalle-texto]').textContent = abrir ? 'Ver menos' : 'Ver qué trae';
    }
  }

  function abrirFicha(plan) {
    const ficha = tarjetas.some((t) => t.dataset.plan === plan) && document.getElementById(`ficha-${plan}`);
    if (ficha) ficha.showModal();
  }

  document.addEventListener('click', (e) => {
    const detalle = e.target.closest('[data-detalle]');
    if (detalle) return desplegar(detalle.closest('[data-plan]'), detalle.getAttribute('aria-expanded') !== 'true');

    const ver = e.target.closest('[data-ficha]');
    if (ver) return abrirFicha(ver.dataset.ficha);

    // Cerrar con el aspa o pulsando fuera del panel (Escape ya lo hace el navegador)
    const ficha = e.target.closest('dialog');
    if (ficha && (e.target === ficha || e.target.closest('[data-cerrar]'))) return ficha.close();

    // El enlace lleva al paso 2. Antes se marca el plan aquí, para encontrarlo elegido al volver atrás.
    const elegir = e.target.closest('[data-elegir]');
    if (elegir && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      marcar(elegir.dataset.elegir);
      parametros.set('plan', elegir.dataset.elegir);
      parametros.delete('ficha');
      history.replaceState(null, '', `?${parametros}`);
    }
  });

  // Recomendador: con leche (o depende), según los cafés al día; sin leche, Reserva
  const formulario = document.querySelector('[data-recomendador]');
  function recomendar() {
    const leche = formulario.elements.leche.value;
    const cafes = formulario.elements.cafes.value;
    const clave = !leche || !cafes ? 'vacio' : leche === 'no' ? 'solo' : `leche-${cafes}`;
    for (const r of formulario.querySelectorAll('[data-resultado]')) r.hidden = r.dataset.resultado !== clave;
  }
  formulario.addEventListener('change', recomendar);
  formulario.addEventListener('submit', (e) => e.preventDefault());
  recomendar(); // el navegador puede recordar las respuestas al volver atrás

  // Desde la portada: ?plan=reserva llega con el plan marcado y ?ficha=reserva, con su ficha abierta
  const elegidaAlLlegar = marcar(parametros.get('plan'));
  if (elegidaAlLlegar) desplegar(elegidaAlLlegar, true);
  abrirFicha(parametros.get('ficha'));

  // Aparición al bajar: los elementos que entran a la vez se escalonan con --orden (la animación está en planes.css)
  const piezas = document.querySelectorAll('.seccion__cabeza, .duracion tr, .seccion__nota, .recomendador fieldset, .recomendador__resultado, .rejilla-tarjetas--dos > li, .banda .lista-condiciones li, .banda .seccion__accion');
  for (const p of piezas) p.classList.add('aparece');
  const mostrar = (el, orden) => { el.style.setProperty('--orden', orden); el.classList.add('visto'); };
  const observador = new IntersectionObserver((entradas) => {
    entradas.filter((e) => e.isIntersecting).forEach((e, i) => { mostrar(e.target, i); observador.unobserve(e.target); });
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of [...tarjetas, ...piezas]) observador.observe(el);
  // Con el teclado se puede llegar a una pieza antes de que aparezca: se muestra al recibir el foco
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest('.aparece:not(.visto), .plan:not(.visto)');
    if (el) mostrar(el, 0);
  });
})();
