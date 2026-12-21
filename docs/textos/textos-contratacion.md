# Textos de los pasos 2 y 3 de la contratación

**Qué es:** los textos de las pantallas «Paso 2 de 3: molienda» y «Paso 3 de 3: resumen» (nodos 2.5 y 2.6 del [mapa del sitio](../mapa-del-sitio.mmd)). Son una **propuesta por revisar**. Lo que falta está marcado como [PENDIENTE].
**Para quién:** Laura, que teme elegir mal la molienda o llevarse una sorpresa con el precio, y Diego, que quiere saber cuándo puede reaccionar.
**Fuentes:** [Brief v2](../Brief%20de%20Proyecto%20Web_%20Club%20de%20Café.md), [guía de tono](guia-de-tono.md), flujos de [Laura](../flujo-suscripcion-laura.md) y [Diego](../flujo-suscripcion-diego.md).

## Paso 2 · Molienda (`web/molienda.html`)

- **Titular (H1):** ¿Cómo preparas el café?
- **Texto:** Toca tu cafetera y te proponemos la molienda. Puedes cambiarla hasta el sábado anterior al tueste, a las 23:59.
- **Plan elegido:** Descubre · 250 g · 14 € al mes, envío incluido. **Enlace:** Cambiar de plan
- **Opciones y respuesta al tocarlas:**

| Opción | Debajo | Respuesta |
|---|---|---|
| Cafetera italiana | Molido para italiana | Te lo mandamos molido para tu italiana. |
| Máquina de espresso | Molido para espresso | Te lo mandamos molido para tu máquina de espresso. |
| Filtro | Molido para filtro | Te lo mandamos molido para filtro. |
| Prensa francesa | Molido para prensa francesa | Te lo mandamos molido para tu prensa francesa. |
| Tengo molinillo | En grano | Te lo mandamos en grano. Si no tienes molinillo, elige la cafetera que usas. |

- **Ayuda (desplegable):** ¿No sabes cuál es la tuya?
  - Cafetera italiana: va al fuego. El agua se pone abajo y el café sube a la parte de arriba.
  - Máquina de espresso: es eléctrica y el café cae directo a la taza, con crema.
  - Filtro: el agua pasa por un filtro de papel y cae en una jarra. También vale para las cafeteras de goteo.
  - Prensa francesa: una jarra con un émbolo que se baja cuando el café está listo.
  - Si usas varias, elige la que más uses.
- **Extras, titular:** ¿Añades algo a tu próximo envío?
- **Extras, texto:** Es opcional. Va solo en ese envío y no pagas más por el envío.
  - Otra bolsa del café del mes · [PENDIENTE: precio]
  - Filtros de papel · [PENDIENTE: precio]. Solo se ofrecen con «Filtro» y «Tengo molinillo».
- **Botón:** Ver resumen
- **Error, si no hay cafetera elegida:** Elige tu cafetera para seguir.

## Paso 3 · Resumen (`web/resumen.html`)

- **Titular (H1):** Revisa tu suscripción
- **Datos:** Plan · Café de este mes · Molienda · Extras (solo si los hay). **Enlaces:** Cambiar / Ver ficha
- **Precio:** 14 € al mes, envío incluido. Si hay extras: «Más los extras, solo en el próximo envío: [PENDIENTE: precio de los extras]»
- **Botón:** Continuar al pago
- **Bajo el botón:** Sin permanencia: te das de baja desde tu cuenta, sin llamar. Solo enviamos a la península.
- **Fechas, antetítulo:** Tus fechas
- **Fechas, titular:** Qué pasa después de pagar
  1. **Lunes [PENDIENTE: fecha].** Tostamos tu primer café y hacemos el cargo. [PENDIENTE: confirmar si el primer cargo se hace al apuntarse]
  2. **Martes [PENDIENTE: fecha].** Tu café sale del tostadero y te llega esa semana.
  3. **Sábado [PENDIENTE: fecha], 23:59.** Hasta entonces puedes saltar el segundo envío, pausar, cambiar de plan o de molienda, o darte de baja. Te avisamos por email antes.
- **Enlace:** Condiciones de la suscripción

## Pendientes

- **Precio de los extras:** Guadua lo entrega antes del 15 de enero de 2027.
- **Fecha del primer envío** y qué pasa si alguien se apunta después del sábado límite.
- **Primer cargo:** si se hace al apuntarse o el lunes de tueste.
- **Enlace de «Continuar al pago»** al checkout de WooCommerce: lo conecta el equipo de desarrollo.
