// Pasos 2 (molienda.html) y 3 (resumen.html). Lo elegido viaja en la dirección, así el botón de volver no pierde nada.
(() => {
  const PLANES = {
    descubre: { nombre: 'Descubre', cantidad: '250\u00a0g', precio: '14\u00a0€', cafe: 'blends de la casa' },
    habitual: { nombre: 'Habitual', cantidad: '500\u00a0g', precio: '24\u00a0€', cafe: 'orígenes que van rotando' },
    reserva: { nombre: 'Reserva', cantidad: '500\u00a0g', precio: '34\u00a0€', cafe: 'micro-lotes y ediciones limitadas' },
  };
  const MOLIENDAS = {
    italiana: { nombre: 'Molido para italiana', respuesta: 'Te lo mandamos molido para tu italiana.' },
    espresso: { nombre: 'Molido para espresso', respuesta: 'Te lo mandamos molido para tu máquina de espresso.' },
    filtro: { nombre: 'Molido para filtro', respuesta: 'Te lo mandamos molido para filtro.', filtros: true },
    prensa: { nombre: 'Molido para prensa francesa', respuesta: 'Te lo mandamos molido para tu prensa francesa.' },
    grano: { nombre: 'En grano', respuesta: 'Te lo mandamos en grano. Si no tienes molinillo, elige la cafetera que usas.', filtros: true },
  };
  const EXTRAS = { bolsa: 'Otra bolsa del café del mes', filtros: 'Filtros de papel' };

  const parametros = new URLSearchParams(location.search);
  const clavePlan = parametros.get('plan');
  const claveMolienda = parametros.get('molienda');
  const plan = Object.hasOwn(PLANES, clavePlan) && PLANES[clavePlan];
  const molienda = Object.hasOwn(MOLIENDAS, claveMolienda) && MOLIENDAS[claveMolienda];
  const extras = [...new Set(parametros.getAll('extra'))].filter((x) => Object.hasOwn(EXTRAS, x));

  const formulario = document.querySelector('[data-molienda]');
  const resumen = document.querySelector('[data-resumen]');

  // Si falta un paso anterior, se vuelve a él
  if (!plan) return location.replace('planes.html');
  if (resumen && !molienda) return location.replace(`molienda.html?plan=${clavePlan}`);

  for (const clave of ['nombre', 'cantidad', 'precio', 'cafe']) {
    for (const el of document.querySelectorAll(`[data-plan-${clave}]`)) el.textContent = plan[clave];
  }

  // Enlaces a otros pasos: llevan consigo lo que ya está elegido
  function elegido() {
    if (!formulario) return new URLSearchParams(parametros);
    return new URLSearchParams(new FormData(formulario));
  }
  function enlazar() {
    for (const a of document.querySelectorAll('[data-ir]')) {
      const datos = elegido();
      if (a.dataset.ir === 'ficha') datos.set('ficha', clavePlan);
      a.href = `${a.dataset.ir === 'molienda' ? 'molienda' : 'planes'}.html?${datos}`;
    }
  }

  if (formulario) {
    const error = formulario.querySelector('[data-error]');
    const radios = [...formulario.querySelectorAll('[name="molienda"]')];
    const filtros = formulario.querySelector('[data-extra-filtros]');

    const actualizar = () => {
      const opcion = MOLIENDAS[formulario.elements.molienda.value];
      formulario.querySelector('[data-respuesta]').textContent = opcion ? opcion.respuesta : '';
      filtros.hidden = !opcion?.filtros;
      filtros.querySelector('input').disabled = filtros.hidden; // oculto no se envía
      if (opcion) {
        error.hidden = true;
        for (const r of radios) r.removeAttribute('aria-invalid');
      }
      enlazar();
      // La dirección guarda la elección: si se va al resumen y se vuelve atrás, sigue ahí
      history.replaceState(null, '', `?${elegido()}`);
    };

    formulario.elements.plan.value = clavePlan;
    for (const r of radios) r.checked = r.value === claveMolienda;
    for (const c of formulario.querySelectorAll('[name="extra"]')) c.checked = extras.includes(c.value);
    actualizar();
    formulario.addEventListener('change', actualizar);
    formulario.addEventListener('submit', (e) => {
      if (formulario.elements.molienda.value) return;
      e.preventDefault();
      error.hidden = false;
      for (const r of radios) r.setAttribute('aria-invalid', 'true');
      radios[0].focus();
    });
  }

  if (resumen) {
    resumen.querySelector('[data-molienda-nombre]').textContent = molienda.nombre;
    const validos = extras.filter((x) => x !== 'filtros' || molienda.filtros);
    for (const el of resumen.querySelectorAll('[data-extras]')) el.hidden = validos.length === 0;
    for (const x of validos) {
      const linea = document.createElement('span');
      linea.textContent = EXTRAS[x];
      resumen.querySelector('[data-extras-lista]').append(linea);
    }
    enlazar();
    // PENDIENTE: sustituir por la llegada al checkout de WooCommerce
    resumen.querySelector('[data-pagar]').addEventListener('click', () => {
      const aviso = document.createElement('span');
      aviso.className = 'pendiente';
      aviso.textContent = '[PENDIENTE: aquí se abre el pago de WooCommerce, que conecta el equipo de desarrollo]';
      resumen.querySelector('[data-aviso-pago]').replaceChildren(aviso);
    });
  }
})();
