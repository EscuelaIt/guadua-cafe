### **Brief de Diseño Web (UX/UI): Club Guadua**

**1\. Alcance y contexto de diseño**

* **Tu rol:** Diseño de experiencia de usuario (flujos/wireframes), diseño visual (UI), identidad visual básica de la marca y redacción de todos los textos de la web: portada, pantallas de contratación, fichas de café, página del Pro y mensajes del área de socio. Desarrollo de HTML y CSS o Javascript.  
* **Entorno técnico:** El desarrollo lo hará otro equipo sobre el WooCommerce actual (integrado con Holded y la pasarela de pago). Tus diseños deben respetar las lógicas estándar de carrito, cuenta de usuario y suscripciones de WooCommerce.  
* **Marca:** La marca es **Guadua Café** y el club, **Club Guadua**. La guadua es el bambú del Eje Cafetero, con el que se construyen los secaderos de café en las fincas a las que compra el tostadero. Es un nombre propio que no se parece a ninguna marca existente.  
  * **Dominios:** guaduacafe.es es el principal, porque solo se vende en la península. guaduacafe.com redirige a él.  
  * **Registro:** la marca está solicitada en la OEPM para café, pero aún no está concedida. Hasta que se conceda, no se usa el símbolo ®.  
  * **Redes:** Instagram @guaduacafe.  
  * **Identidad visual:** como la marca es nueva, no existe manual. Diseño propone logotipo, paleta y tipografías dentro del hito de UI.

**2\. Objetivos que debe resolver el diseño**

* Convertir visitas en **150 socios activos** y **10 oficinas** en 6 meses, facilitando una retención alta (70 % en el segundo envío) gracias a la transparencia en precios, plazos y facilidad de baja.  
* Convivir con la venta puntual actual sin canibalizarla, ofreciendo una ruta clara para pasar de compra única a suscripción.  
* Transmitir tres atributos clave desde la portada: **cercano, cuidado y claro** (inspiración: fotografía tipo *Nomad Coffee [https\://nomadcoffee.es/](https://nomadcoffee.es/)* , aire/espaciado tipo *Aesop [https\://www\.aesop.es/](https://www.aesop.es/)* , claridad explicativa tipo *Oatly https\://www\.oatly.com/*, sin caer en un diseño tan editorial que oculte qué se vende).

**3\. Planes, precios y condiciones**

* **Planes domésticos (al mes, envío incluido):**  
  * **Descubre:** 250 g de blends de la casa, 14 €. Es el plan de entrada para quien quiere probar.  
  * **Habitual:** 500 g de orígenes que van rotando, 24 €.  
  * **Reserva:** 500 g de micro-lotes y ediciones limitadas, 34 €.  
* **Plan Pro (oficinas, por presupuesto):**  
  * **Pro con máquina:** desde 89 € al mes, con máquina, café, consumibles y mantenimiento. El precio final depende del consumo de cada oficina. Tiene un compromiso de 12 meses por la máquina y no lleva fianza. La asistencia del técnico es en 48 horas laborables. Solo está disponible en la provincia del tostadero.  
  * **Pro solo café:** café en cantidad para oficinas que ya tienen máquina o que están fuera de la provincia. No tiene permanencia.  
* **Calendario:** un envío al mes. Se tuesta el lunes y se envía el martes. Solo a la península.  
* **Fecha límite para cambios:** el sábado anterior al tueste, a las 23:59. Hasta entonces se puede saltar el envío, pausar, cambiar de plan o de molienda y cancelar. El cargo se hace el lunes de tueste.  
* **Sin permanencia** en Descubre, Habitual y Reserva: se cancela cuando quieras desde la web, sin llamar.  
* **Pausa:** hasta 2 meses seguidos. También se puede saltar un único envío.  
* **Molienda:** en grano, espresso, filtro, italiana o prensa francesa. Se puede cambiar en cualquier momento antes de la fecha límite.  
* **Extras puntuales:** bolsa extra del café del mes y filtros. Se añaden al siguiente envío sin coste de envío adicional.

**4\. Arquitectura y pantallas clave a diseñar**

El mapa del sitio está en el diagrama Mermaid [mapa-del-sitio.mmd](mapa-del-sitio.mmd).

* **Portada:** CTA principal «Elige tu café», bloque explicativo de «cómo funciona» (eliges plan y molienda, tostamos el lunes, lo recibes esa semana, lo cambias o lo pausas cuando quieras), acceso visible a «Café para oficinas» y enlace a la tienda puntual actual.  
* **Flujo de suscripción (3 pasos):**  
  * **Elige plan:** Descubre, Habitual o Reserva. Cada plan enseña el café de este mes y enlaza a su ficha.  
  * **Elige molienda:** se pregunta «¿Cómo preparas el café?» y se propone la molienda que corresponde. También se pueden añadir extras.  
  * **Resumen y pago:** precio final con el envío incluido, fecha del primer envío y fecha límite para cambios.  
  * *Microcopy contextual:* Integrar ayudas visuales en cada paso (qué molienda elegir, cuánto dura una bolsa, perfil de sabor y envío) y destacar antes de pagar que no hay permanencia y que la baja se hace en la web.  
* **Ficha de café:** Jerarquizar primero sabor y método de preparación; dejar origen, finca, proceso, nivel de tueste y fecha de tueste accesibles para usuarios avanzados. La misma plantilla servirá después para la tienda.  
* **Landing B2B («Café para oficinas», Plan Pro):**  
  * Explica las dos modalidades del Pro y sus condiciones: el «desde 89 €», el compromiso de 12 meses, que no hay fianza, que el mantenimiento está incluido y la asistencia en 48 h laborables.  
  * Formulario de presupuesto: código postal, número de personas, si ya tienen máquina y consumo aproximado, con la opción «No lo sé».  
  * El código postal decide qué modalidad se propone. Fuera de la provincia, se explica que solo está disponible Pro solo café.  
* **Área del socio (integrada en la cuenta actual de WooCommerce):**  
  * Estados que diseñar: próximo envío y cargo, fecha límite para cambios, envío saltado, suscripción pausada (y fecha de reanudación) y suscripción cancelada.  
  * Acciones: saltar envío, pausar 1 o 2 meses, cambiar de plan, cambiar molienda, cambiar dirección, añadir extras y darse de baja.  
  * Cada acción se confirma con un mensaje que dice a qué envío afecta.  
  * Los clientes Pro ven sus pedidos y facturas. Los cambios de su contrato se gestionan directamente con el tostadero.  
* **Páginas legales y condiciones:** condiciones de suscripción, del Pro, de envíos y de devoluciones.

**5\. Contenido, plazos y aprobaciones**

* **Fotografía:** ya hay fotos del tostadero, del equipo y del tueste. La nueva sesión es en **enero de 2027**: el tostador, los cafeteros y el producto (bolsas, caja de envío y preparación). Sin vídeo.  
* **Textos:** los redacta el equipo de diseño. El responsable de tueste nos pasa los datos de cada café y Marta todo lo que haga falta sobre el tostadero y las fincas. Ellos solo revisan.  
* **Contenido que entrega Guadua antes del 15 de enero de 2027:** catálogo de cafés del primer trimestre (blends de Descubre, orígenes de Habitual y lotes de Reserva) con sus datos de ficha, y los precios de los extras.  
* **Imprescindible para el lanzamiento:** suscripción online, área de socio y página del Pro con el formulario de presupuesto.  
* **Después del verano de 2027:** blog y nueva tienda de compras sueltas. Hasta entonces, la venta puntual sigue en la tienda actual de WooCommerce, sin rediseño.  
* **Hitos:**  
  * **Recorridos de compra (UX):** aprobación a mediados de diciembre de 2026.  
  * **Diseño visual (UI) e identidad:** aprobación a finales de enero de 2027, ya con las fotos de la sesión.  
  * **Beta cerrada:** febrero de 2027, con unos 25 clientes.  
  * **Lanzamiento:** 1 de marzo de 2027.  
* **Aprobaciones:** Marta centraliza un único listado de feedback en cada uno de los tres hitos: **1\) Recorridos de compra (UX), 2\) Diseño visual (UI) y 3\) Revisión de beta**.

**6\. Público objetivo (Proto-personas)**

* **Laura — Particular habitual (plan Descubre o Habitual):** 36 años, prepara café a diario en cafetera italiana con leche y sin molinillo. Busca acertar con un café con cuerpo sin tecnicismos y recibirlo de forma recurrente, pero le frena elegir mal la molienda, el coste del envío o comprometerse antes de probarlo.  
  * *Diseño:* Guiar la molienda por método («¿Cómo preparas el café?»). Presentar Descubre como forma de probar sin compromiso y dejar claro que el envío está incluido.  
* **Diego — Particular explorador (plan Reserva):** 32 años, usa molinillo y filtro, y revisa origen, proceso y fecha de tueste. Quiere descubrir cafés nuevos sin acumular bolsas abiertas ni perder control sobre las renovaciones.  
  * *Diseño:* Mostrar la ficha completa del café del mes en el flujo. Avisarle del nuevo café antes de la fecha límite (sábado) con un enlace directo a «Saltar este envío».  
* **Nuria — B2B / Oficinas (Plan Pro):** Coordina compras para 22 personas y necesita aprobación de administración. Busca suministro continuo, coste predecible y soporte técnico incluido, sin tener que calcular kilos de consumo antes de pedir presupuesto ni descubrir fianzas tarde.  
  * *Diseño:* Acceso directo desde portada a «Café para oficinas». Condiciones visibles antes del formulario (desde 89 €, 12 meses, sin fianza, mantenimiento y asistencia en 48 h). Formulario corto con opción «No lo sé» en consumo.

**7\. Pendientes**

* **Precio del Pro solo café.** Marta lo está calculando. No bloquea el diseño, porque se muestra como «por presupuesto».  
* **Política de devoluciones.** Marta la está revisando con su gestora. Hace falta para la página de condiciones antes de la beta.  
* **Provincia del servicio técnico.** Hay que confirmarla para nombrarla en la landing y validar el código postal del formulario.

**8\. Propuestas de suscripción más interesantes como referencia de marca**  
[https\://www\.rightsidecoffee.com/](https://www.rightsidecoffee.com/)  
[https\://ineffablecoffee.com/](https://ineffablecoffee.com/)
