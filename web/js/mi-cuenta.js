// Mi cuenta (mi-cuenta.html) · maqueta del área de socio.
// Abre el panel de cada acción, enseña a qué envío afecta según la opción elegida y, al confirmar,
// pone el mensaje de confirmación en la tarjeta del próximo envío y cambia el estado.
// En WooCommerce, confirmar será una petición a la suscripción; aquí solo cambia la página.
(function () {
  var suscripcion = document.querySelector('[data-suscripcion]');
  if (!suscripcion) return;
  var mensaje = suscripcion.querySelector('[data-mensaje]');
  var ESTADOS = ['activa', 'pasada', 'saltado', 'pausada', 'baja'];

  // Revisar estados: mi-cuenta.html?estado=pausada
  var estadoInicial = new URLSearchParams(location.search).get('estado');
  if (ESTADOS.indexOf(estadoInicial) !== -1) suscripcion.dataset.estado = estadoInicial;

  // Abrir paneles
  document.addEventListener('click', function (evento) {
    var boton = evento.target.closest('[data-abrir]');
    if (!boton) return;
    var panel = document.getElementById('panel-' + boton.dataset.abrir);
    if (!panel) return;
    // Desde un menú («Gestionar el envío», «Editar el plan», «Gestionar la suscripción») se pasa a la opción: el menú se cierra
    var menu = boton.closest('dialog');
    if (menu) menu.close('volver');
    panel.querySelector('form').reset();
    // En los menús, cada opción solo aparece en los estados en los que tiene sentido (por ejemplo, no se salta un envío ya saltado)
    panel.querySelectorAll('[data-solo-envio]').forEach(function (opcion) {
      opcion.hidden = opcion.dataset.soloEnvio.split(' ').indexOf(suscripcion.dataset.estado) === -1;
    });
    actualizarPanel(panel);
    panel.showModal();
  });

  // Los enlaces de un menú a otra parte de la página (dirección, tarjeta) cierran el menú
  document.addEventListener('click', function (evento) {
    var enlace = evento.target.closest('dialog a[href^="#"]');
    if (enlace) enlace.closest('dialog').close('volver');
  });

  document.querySelectorAll('dialog.panel').forEach(function (panel) {
    var form = panel.querySelector('form');

    form.addEventListener('change', function () { actualizarPanel(panel); });

    // Cerrar al pulsar el velo
    panel.addEventListener('click', function (evento) {
      if (evento.target === panel) panel.close('volver');
    });

    form.addEventListener('submit', function (evento) {
      if (!evento.submitter || evento.submitter.value !== 'confirmar') return;
      confirmar(panel);
    });
  });

  // Texto de «a qué envío afecta» y botón de confirmar activo solo si hay algo que cambiar
  function actualizarPanel(panel) {
    var afecta = panel.querySelector('[data-afecta]');
    var elegida = panel.querySelector('input[type="radio"]:checked');
    var marcadas = panel.querySelectorAll('input[type="checkbox"]:checked');
    var confirmarBoton = panel.querySelector('[data-requiere-cambio]');

    if (afecta && elegida) {
      var cargo = suscripcion.querySelector('[data-cargo]');
      afecta.innerHTML = elegida.defaultChecked && panel.dataset.textoActual
        ? panel.dataset.textoActual
        : elegida.dataset.afecta.replace('{precio}', cargo ? cargo.innerHTML : '');
    }
    if (afecta && panel.querySelector('input[type="checkbox"]')) {
      afecta.textContent = marcadas.length
        ? 'Van en el envío del martes 6 de abril, sin coste de envío. El cargo del lunes 5 sube lo que cuesten los extras.'
        : 'Elige lo que quieras añadir al envío del martes 6 de abril.';
    }
    if (confirmarBoton) {
      var hayCambio = elegida ? !elegida.defaultChecked : marcadas.length > 0;
      confirmarBoton.disabled = !hayCambio;
    }
  }

  function confirmar(panel) {
    var elegida = panel.querySelector('input[type="radio"]:checked');
    var marcadas = Array.prototype.slice.call(panel.querySelectorAll('input[type="checkbox"]:checked'));
    var texto = (elegida && elegida.dataset.confirmacion) || panel.dataset.confirmacion;

    // Datos de la tarjeta que cambian
    if (elegida && elegida.dataset.plan) {
      poner('[data-plan]', elegida.dataset.plan);
      poner('[data-plan-detalle]', elegida.dataset.detalle);
      poner('[data-cargo]', elegida.dataset.precio);
      poner('[data-plan-precio]', elegida.dataset.precio);
      marcarActual(panel, elegida);
    }
    if (elegida && elegida.dataset.molienda) {
      poner('[data-molienda]', elegida.dataset.molienda);
      marcarActual(panel, elegida);
    }
    if (marcadas.length) {
      var nombres = marcadas.map(function (casilla) { return casilla.dataset.extra; });
      poner('[data-extras]', nombres.join(' y '));
      texto = 'Añadido al envío del martes 6 de abril, sin coste de envío: ' + nombres.join(' y ').toLowerCase() + '.';
    }

    if (panel.dataset.nuevoEstado) suscripcion.dataset.estado = panel.dataset.nuevoEstado;

    if (texto) {
      mensaje.innerHTML = texto;
      mensaje.hidden = false;
      mensaje.focus({ preventScroll: true });
      mensaje.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  // El mismo dato puede estar en la tarjeta y en un menú: se cambia en todos
  function poner(selector, html) {
    document.querySelectorAll(selector).forEach(function (elemento) { elemento.innerHTML = html; });
  }

  // La opción confirmada pasa a ser la actual: queda marcada al volver a abrir el panel
  function marcarActual(panel, elegida) {
    panel.querySelectorAll('input[type="radio"]').forEach(function (opcion) { opcion.defaultChecked = opcion === elegida; });
    var etiqueta = panel.querySelector('.opcion-panel .etiqueta');
    if (etiqueta) elegida.parentNode.querySelector('.opcion-panel__textos > strong').appendChild(etiqueta);
  }

  // Dirección: aviso de solo península (Baleares 07, Canarias 35 y 38, Ceuta 51, Melilla 52)
  var cp = document.querySelector('[data-cp]');
  var avisoCp = document.querySelector('[data-aviso-cp]');
  if (cp && avisoCp) {
    cp.addEventListener('input', function () {
      var fuera = /^(07|35|38|51|52)\d{3}$/.test(cp.value.trim());
      avisoCp.hidden = !fuera;
      cp.setAttribute('aria-invalid', fuera ? 'true' : 'false');
    });
  }
})();
