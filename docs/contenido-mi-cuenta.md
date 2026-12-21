# Contenido de Mi cuenta (área de socio) · MVP

**Qué es:** el contenido del área «Mi cuenta» para el lanzamiento (nodos 6, 6.1 a 6.4 y 6.7 del [mapa del sitio](mapa-del-sitio.mmd)). Para cada bloque se indica qué contenido lleva, a qué proto-persona sirve y qué acción invita a hacer. Describe el contenido, no los textos finales. El wireframe está en [wireframes/mi-cuenta.html](../wireframes/mi-cuenta.html) y usa la misma numeración.
**Fuentes:** [Brief v2](Brief%20de%20Proyecto%20Web_%20Club%20de%20Café.md) (apartado 4, «Área del socio»), [proto-personas](Tres%20proto-personas%20para%20el%20club%20del%20tostadero.md), [flujo de Laura](flujo-suscripcion-laura.md), [flujo de Diego](flujo-suscripcion-diego.md), [flujo de Nuria](flujo-presupuesto-nuria.md) y [guía de tono](textos/guia-de-tono.md).

**Criterio del MVP:** entra lo que el brief pide para el área de socio (los cinco estados, las siete acciones con su confirmación y la cuenta Pro con pedidos y facturas) y lo que WooCommerce ya trae de serie. Todo lo demás queda para después del lanzamiento (ver el final del documento).

**Por qué la pantalla empieza por el próximo envío:** quien entra en su cuenta viene a saber cuándo llega el café y cuánto le van a cobrar, o a cambiar algo antes del sábado. Por eso la portada de la cuenta es una tarjeta con el próximo envío, la fecha límite y los botones de control.

**Base técnica:** cuenta y suscripciones estándar de WooCommerce. Cada sección del menú es un *endpoint* de la cuenta actual; cambian el orden, los nombres y la portada, no el sistema.

---

## Qué viene a hacer cada proto-persona

| Proto-persona | Tarea | Bloque |
|---|---|---|
| **Laura** | Ver cuándo llega su café y cuánto le van a cobrar, con el envío | 2 |
| | Pasar de Descubre a Habitual | 6 |
| | Cambiar la molienda | 7 |
| | Darse de baja sin llamar | 9 |
| **Diego** | Ver qué café le toca y hasta cuándo puede reaccionar | 2 |
| | Saltar un envío o pausar 1 o 2 meses | 5 |
| | Añadir una bolsa extra del café del mes | 8 |
| **Nuria** | Ver pedidos y descargar facturas para administración | 11 |
| | Saber con quién hablar para cambiar el contrato o avisar de una avería | 11 |

---

## 1. Cabecera y menú de la cuenta

- **Contenido:** la cabecera del sitio con «Mi cuenta» marcado, un saludo con el nombre y el menú: **Mi suscripción** (portada), **Pedidos y facturas**, **Pago**, **Direcciones**, **Datos de la cuenta**, **Salir**. En móvil, el menú es una fila con scroll horizontal.
- **A quién sirve:** Laura y Diego: «¿Dónde gestiono mi suscripción?».
- **Acción:** moverse entre secciones.

## 2. Mi suscripción (portada de la cuenta)

El bloque se titula **«Mi suscripción»**, igual que la opción del menú que lleva a él. A primera vista solo enseña lo esencial: **cuándo llega el próximo envío, cuánto cuesta y hasta cuándo se puede cambiar**, y **en qué plan estás**. El resto de opciones no está en la portada: se abren desde tres botones, cada uno con su panel aparte (bloque 4).

- **Cabecera:** «Mi suscripción» y, al lado, el estado de la suscripción con icono: **Activa**, **Pausada hasta el 8 de junio** o **Dada de baja**. El estado de un envío (Saltado) va dentro de su tarjeta, para que no se confundan.
- **Tarjeta «Tu próximo envío»:**
  1. Tres datos clave, grandes: **Te llega** («Semana del 6 de abril», sale el martes 6), **Precio** («14 €», envío incluido, se cobra el lunes 5) y **Cambios hasta** («sábado 3 de abril», a las 23:59, con el sello de fecha).
  2. El café del envío en una línea, con miniatura: nombre, sabor y «Ver el café».
  3. Botón **«Gestionar el envío»**.
- **Tarjeta «Tu plan»:** el nombre del plan en grande («Descubre»), qué incluye (250 g de blends de la casa), precio al mes y molienda. Botón **«Editar el plan»**.
- **Línea «Gestionar la suscripción»:** bajo las dos tarjetas, «Pausar, cambiar la dirección o la tarjeta, o darte de baja» y el botón **«Gestionar la suscripción»**. Nombra la baja para que se encuentre sin buscar, aunque esté dentro.
- **A quién sirve:** Laura: «¿Cuánto me cobráis y cuándo?». Diego: «¿Qué café me toca y hasta cuándo puedo saltármelo?».

### Qué hay dentro de cada botón

| Botón | Panel con | Notas |
|---|---|---|
| **Gestionar el envío** | Saltar este envío · Añadir extras | Arriba, la fecha límite. «Saltar» no aparece si el envío ya está saltado. |
| **Editar el plan** | Cambiar de plan · Cambiar la molienda | Cada opción dice cómo está ahora («Ahora: Descubre, 14 €»). |
| **Gestionar la suscripción** | Pausar 1 o 2 meses · Cambiar la dirección · Cambiar la tarjeta · Darme de baja | La baja va al final, separada, como enlace y con «Sin permanencia: te das de baja desde aquí, sin llamar». «Pausar» no aparece si ya está pausada. |

Cada opción abre su propio panel con el patrón del bloque 4. Dirección y tarjeta llevan a sus secciones de la página.

## 3. Estados de la suscripción

| Estado | Qué dice |
|---|---|
| **Activa, antes de la fecha límite** | Lo del bloque 2: te llega, precio y cambios hasta. |
| **Activa, pasada la fecha límite** (en «Tu próximo envío», en lugar de «Cambios hasta») | «El envío del martes 6 de abril ya está en marcha. Los cambios que hagas ahora valen para el del martes 4 de mayo.» |
| **Activa, envío saltado** (etiqueta «Saltado» en «Tu próximo envío», en lugar de los datos clave) | «Te saltas el envío del martes 6 de abril. No te cobraremos el lunes 5. Tu próximo envío es el martes 4 de mayo.» |
| **Pausada** (etiqueta «Pausada hasta el 8 de junio» junto a «Mi suscripción») | En «Tu próximo envío»: «No hay envíos ni cargos hasta el martes 8 de junio, que volvemos a enviarte.» |
| **Dada de baja** | «Te diste de baja el 2 de abril. No hay más envíos ni cargos.» Pedidos y facturas siguen disponibles, y un enlace a «Elige tu café». |

Los cargos fallidos usan el aviso y el botón de pago estándar de WooCommerce Subscriptions, con el texto adaptado al tono.

## 4. Panel de cada acción (patrón común)

1. **Panel** (lateral en escritorio, pantalla completa en móvil) con la opción que hay que elegir.
2. **A qué envío afecta** y cómo cambia el cargo, antes de confirmar.
3. **Botón con el verbo de la acción** («Saltar este envío», no «Aceptar») y «Volver».
4. **Mensaje de confirmación** en la tarjeta del bloque 2 y el mismo texto por email (nodo 11.4).

## 5. Saltar y pausar

- **Saltar este envío:** sin nada que elegir. Dice qué envío se salta, que no hay cargo ese lunes y cuál es el siguiente. Solo el próximo envío.
- **Pausar:** «1 mes» o «2 meses», cada una con su fecha de reanudación.
- **A quién sirve:** Diego: «me quedan bolsas abiertas».

## 6. Cambiar de plan

- **Contenido:** las tres tarjetas (la actual, marcada «Tu plan») con cantidad, tipo de café y precio con envío incluido. Al elegir, a qué envío afecta y el nuevo cargo.
- **A quién sirve:** Laura: «me ha gustado, quiero el de 500 g».

## 7. Cambiar molienda

- **Contenido:** «¿Cómo preparas el café?» con italiana, espresso, filtro, prensa francesa y en grano. La actual, marcada.
- **A quién sirve:** Laura y Diego.

## 8. Añadir extras

- **Contenido:** bolsa extra del café del mes y filtros, con precio y cantidad: «Van en tu próximo envío, sin coste de envío». Lo añadido aparece en el bloque 2 con «Quitar» hasta la fecha límite.
- **A quién sirve:** Diego: «quiero otra bolsa de este».

## 9. Darse de baja

- **Contenido:** una sola pantalla con a qué envío afecta y que no habrá más cargos, y el botón «Darme de baja». Antes de la fecha límite: «No recibirás el envío del martes 6 de abril». Después: «Recibirás el del martes 6 de abril, que ya está pagado, y no habrá más». Tras confirmar, el texto de despedida de la guía de tono.
- **A quién sirve:** Laura y Diego: «¿puedo irme sin llamar?».

## 10. Secciones estándar de WooCommerce

- **Pedidos y facturas:** fecha, importe, estado y factura en PDF de cada cargo. Incluye las compras de la tienda.
- **Pago:** tarjeta guardada y «Cambiar tarjeta».
- **Direcciones:** dirección de envío, con el aviso de solo península y la línea de a qué envío afecta.
- **Datos de la cuenta:** nombre, email y contraseña.

## 11. Cuenta Pro (Nuria)

Sin suscripción doméstica: no muestra saltar, pausar ni baja.

- **Contenido:** pedidos y facturas con descarga en PDF, los datos de facturación de la empresa y un aviso fijo: «Para cambiar el contrato o avisar de una avería, llámanos o escríbenos» con teléfono y email, y «asistencia técnica en 48 horas laborables» (Pro con máquina).
- **A quién sirve:** Nuria: «administración me pide la factura» y «la máquina no va».

---

## Mensajes de confirmación

Ejemplo con hoy jueves 1 de abril y el próximo envío el martes 6 de abril:

| Acción | Mensaje |
|---|---|
| Saltar | «Te saltas el envío del martes 6 de abril. No te cobraremos el lunes 5. Tu próximo envío es el martes 4 de mayo.» |
| Pausar 1 mes | «Has pausado tu suscripción. No hay envíos ni cargos hasta el martes 4 de mayo, que volvemos a enviarte.» |
| Pausar 2 meses | «Has pausado tu suscripción. No hay envíos ni cargos hasta el martes 8 de junio, que volvemos a enviarte.» |
| Cambiar plan | «Desde el envío del martes 6 de abril recibes Habitual: 500 g, 24 € al mes, envío incluido. El cargo del lunes 5 será de 24 €.» |
| Cambiar molienda | «Desde el envío del martes 6 de abril te lo mandamos molido para italiana.» |
| Añadir extras | «Añadida una bolsa extra de [café] al envío del martes 6 de abril, sin coste de envío. El cargo del lunes 5 será de [importe].» |
| Cambiar dirección | «Desde el envío del martes 6 de abril lo enviamos a [dirección].» |
| Darse de baja | «Te has dado de baja. No recibirás el envío del martes 6 de abril y no te cobraremos nada más. Gracias por estos meses de café. Si vuelves, tu cuenta sigue aquí.» |
| Pasada la fecha límite | Igual, con el envío siguiente, y antes: «El envío del martes 6 de abril ya está en marcha.» |

---

## Fuera del MVP (después del lanzamiento)

- Seguimiento del envío con línea de tiempo.
- Historial «Mis cafés» con fichas (nodo 6.5).
- Acceso directo desde el email sin iniciar sesión (nodo 6.6). En el MVP, el botón del email lleva a la cuenta.
- Deshacer un salto, reanudar antes de tiempo y cambiar la fecha de reanudación.
- Ayuda para elegir plan («¿más cuerpo o más suave?») y alternativas dentro de la baja.
- Pregunta por el motivo de la baja.
- Preferencias de emails.
- Cuenta Pro ampliada: resumen del contrato, formulario de avería con seguimiento, descarga de varias facturas a la vez y contacto personal.
- Bloque de ayuda con preguntas frecuentes dentro de la cuenta.

## Pendientes para Marta

- **Pausas seguidas.** «Hasta 2 meses seguidos»: ¿se puede volver a pausar justo al reanudar?
- **Cambios pasada la fecha límite.** Propuesta: valen para el envío siguiente.
- **Precio de los extras** (llega antes del 15 de enero de 2027).
