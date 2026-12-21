# Textos de la sección de planes

**Qué es:** los textos finales de la pantalla «Elige tu café · Paso 1 de 3», bloque a bloque y en el mismo orden que en el [wireframe de planes](../../wireframes/planes.html). Lo que falta está marcado como [PENDIENTE]. Lo que está redactado pero necesita el visto bueno de Guadua antes de publicarse, como [POR VALIDAR].
**Para quién:** Laura, que duda entre Descubre y Habitual, y Diego, que busca Reserva.
**Palabra clave principal (propuesta, por comprobar):** planes de café. «Suscripción de café» es la de la portada y «blend de café», la de Descubre.
**Fuentes:** [Brief v2](../Brief%20de%20Proyecto%20Web_%20Club%20de%20Café.md) (manda en precios y condiciones), [guía de tono](guia-de-tono.md), [contenido de los planes](../contenido-planes.md), flujos de [Laura](../flujo-suscripcion-laura.md) y [Diego](../flujo-suscripcion-diego.md), y [textos de la portada](textos-home.md).

---

## 1. Cabecera del paso

- **Progreso:** 1 · Plan — 2 · Molienda — 3 · Resumen
- **Progreso para lectores de pantalla:** Paso 1 de 3: plan
- **Titular (H1):** Elige tu plan de café
- **Lo que comparten los tres planes:**
  - Envío incluido
  - Un envío al mes, solo a la península
  - Sin permanencia

## 2. Las tres tarjetas de plan

| | Descubre | Habitual | Reserva |
|---|---|---|---|
| Etiqueta | Para probar | — | — |
| Estado al elegirlo | Seleccionado | Seleccionado | Seleccionado |
| Para quién es | Para probar el club | Para el café de cada día | Para descubrir cafés distintos |
| **Cantidad** | 250 g | 500 g | 500 g |
| **Qué café trae** | Blends de la casa | Orígenes que van rotando | Micro-lotes y ediciones limitadas |
| **Precio** | 14 €/mes, envío incluido | 24 €/mes, envío incluido | 34 €/mes, envío incluido |
| **Cuánto dura** [POR VALIDAR] | Unas 2 semanas, con 1 café al día | Alrededor de 1 mes, con 1 café al día | Alrededor de 1 mes, con 1 café al día |
| **Café de este mes** | [PENDIENTE: nombre del blend] | [PENDIENTE: nombre del origen] | [PENDIENTE: nombre del lote] |
| Sabor | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] |
| Método | Va bien con [PENDIENTE] | Va bien con [PENDIENTE] | Va bien con [PENDIENTE] |
| Origen y proceso | — | — | [PENDIENTE: origen · proceso] |
| Enlace | Ver ficha | Ver ficha | Ver ficha |
| Botón | Elegir Descubre | Elegir Habitual | Elegir Reserva |

- **Botón para desplegar el detalle:** Ver qué trae / Ver menos. De entrada, la tarjeta enseña para quién es, cantidad, precio y botón; «Qué café trae», «Cuánto dura» y «Café de este mes» se despliegan.
- **Enlaces de ayuda bajo las tarjetas:** ¿Cuánto te dura? · ¿No sabes cuál? · ¿Habitual o Reserva?

## 3. Ficha del café del mes (panel)

El titular de este bloque en el wireframe («Estado: panel de ficha abierto…») es una nota de diseño y no se publica.

- **Título:** [PENDIENTE: nombre del café] · Descubre / Habitual / Reserva
- **Cerrar:** Cerrar
- **Texto alternativo de la foto:** Bolsa de [PENDIENTE: nombre del café], de 250 g / 500 g
- **Sabor:** [PENDIENTE: sabor en palabras sencillas]
- **Método:** Va bien con [PENDIENTE: método, y si va bien con leche]
- **Primer desplegable:** Origen, proceso y fecha de tueste

| Dato | Texto |
|---|---|
| Origen | [PENDIENTE] |
| Finca y productor | [PENDIENTE] |
| Variedad | [PENDIENTE] |
| Proceso | [PENDIENTE] |
| Altitud | [PENDIENTE] |
| Nivel de tueste | [PENDIENTE] |
| Fecha de tueste | Se tuesta el [PENDIENTE: lunes y fecha] y sale el [PENDIENTE: martes y fecha] |

- **Segundo desplegable:** Por qué lo hemos elegido este mes
- **Nota del tostador:** [PENDIENTE: 2 o 3 frases del responsable de tueste]
- **Botón:** Elegir Descubre / Elegir Habitual / Elegir Reserva, según la ficha abierta

## 4. Ayuda: ¿Cuánto te dura?

- **Antetítulo:** La cantidad
- **Titular:** ¿Cuánto te dura una bolsa?
- **Tabla** [POR VALIDAR]:

| Cafés al día | 250 g | 500 g |
|---|---|---|
| 1 café | Unas 2 semanas | Alrededor de 1 mes |
| 2 cafés | Alrededor de 1 semana | Unas 2 semanas |
| 3 o más | Menos de 1 semana | Menos de 2 semanas |

- **Nota** [POR VALIDAR]: Cálculo orientativo con 15 g por café, lo que lleva una italiana. Si se te queda corto, en el paso 2 puedes añadir otra bolsa del café del mes sin pagar más por el envío.

## 5. Ayuda: ¿No sabes cuál?

- **Antetítulo:** Ayuda para elegir
- **Titular:** ¿No sabes cuál elegir?
- **Pregunta 1:** ¿Lo tomas con leche?
  - Sí · No · Depende
- **Pregunta 2:** ¿Cuántos cafés tomas al día?
  - 1 · 2 · 3 o más
- **Antes de contestar:** Contesta a las dos preguntas y te proponemos un plan.
- **Resultados** [POR VALIDAR: la lógica, con el responsable de tueste]:

| Leche | Cafés al día | Resultado | Botón |
|---|---|---|---|
| Sí o depende | 1 | **Te proponemos Descubre.** Es la forma de probar el club: 250 g de un blend de la casa por 14 € al mes, envío incluido. | Elegir Descubre |
| Sí o depende | 2 | **Te proponemos Habitual.** Con 2 cafés al día, 250 g se te quedarían cortos. Son 500 g por 24 € al mes, envío incluido. | Elegir Habitual |
| Sí o depende | 3 o más | **Te proponemos Habitual.** Son 500 g por 24 € al mes, envío incluido. Si necesitas más, puedes añadir otra bolsa en el paso 2. | Elegir Habitual |
| No | 1, 2, 3 o más | **Te proponemos Reserva.** Sin leche, se notan más las diferencias entre un café y otro. Son 500 g por 34 € al mes, envío incluido. Si quieres gastar menos, Habitual trae la misma cantidad por 24 €. | Elegir Reserva |

## 6. Habitual o Reserva

- **Antetítulo:** Habitual o Reserva
- **Titular:** Cómo cambia el café en Habitual y en Reserva
- **Habitual:**
  - **Cada cuánto cambia:** [PENDIENTE: frecuencia con la que rota el origen]
  - **Quién lo elige y cómo:** Lo elige quien lo tuesta. [PENDIENTE: criterio]
  - **Con leche:** [PENDIENTE: confirmar si todos van bien con leche]. Si todos van bien: «Todos van bien con leche.» Si no: «En la ficha de cada café te decimos si va bien con leche.»
  - **Enlace:** Ver el café de este mes en Habitual
- **Reserva:**
  - **Cada cuánto cambia:** [PENDIENTE: frecuencia con la que cambia el lote]
  - **Quién lo elige y cómo:** Lo elige quien lo tuesta. [PENDIENTE: criterio]
  - **Qué es una edición limitada** [POR VALIDAR]: Un micro-lote es una cantidad pequeña de café que la finca separa del resto. Cuando se acaba, pasamos a otro.
  - **Enlace:** Ver el café de este mes en Reserva

## 7. Tú decides cada mes

- **Antetítulo:** Sin permanencia
- **Titular:** Tú decides cada mes
- **Lista:**
  - Saltar un envío.
  - Pausar hasta 2 meses.
  - Cambiar de plan o de molienda.
  - Darte de baja desde tu cuenta, sin llamar.
- **Fecha límite:** Puedes hacerlo hasta el sábado anterior al tueste, a las 23:59. Te avisamos por email antes de cada envío. El cargo se hace el lunes de tueste.
- **Enlace:** Condiciones de la suscripción

## 8. Salidas secundarias

- **Enlace 1:** Comprar una bolsa suelta
- **Enlace 2:** Café para oficinas

## Cabecera y pie de la web

Son los mismos textos que en la portada. En la cabecera, «Planes» aparece como página actual.

---

## Título de la página y descripción para buscadores

- **Título (`<title>`):** Planes de café desde 14 €/mes · Guadua Café
- **Descripción (`meta description`):** Elige tu plan de café: Descubre, Habitual o Reserva. Un envío al mes de 250 g o 500 g, desde 14 € al mes, envío incluido y sin permanencia.

---

## Notas para diseño

- **«Solo a la península» va en la cabecera del paso.** El wireframe dice solo «Un envío al mes». Se añade porque el flujo de Laura señala como abandono enterarse de la zona de envío en el checkout.
- **El botón del panel y el del resultado llevan el nombre del plan.** El wireframe dice «Elegir este plan» y «Elegir el plan recomendado». Con el nombre se sabe qué se elige, y el texto es el mismo que en la tarjeta.
- **Nada de esto va entre corchetes ni con la etiqueta [POR VALIDAR] en la web.** Si un dato no llega a tiempo, se quita su línea. Si no se valida la duración, se quitan la fila «Cuánto dura», el bloque 4 y su enlace de ayuda.

## Pendientes de esta página

**Del responsable de tueste**

- **Café de este mes de cada plan** y datos de ficha: catálogo del primer trimestre, antes del 15 de enero de 2027 (bloques 2 y 3).
- **Gramos por café según el método.** Los 15 g salen del flujo de Laura, y las duraciones son el cálculo a partir de ese dato (bloques 2 y 4).
- **Lógica de la recomendación:** si los blends de Descubre y los orígenes de Habitual van bien con leche, y si Reserva encaja mejor con quien lo toma solo (bloque 5).
- **Cada cuánto cambia el café en Habitual y en Reserva, y con qué criterio** (bloque 6).
- **Definición de micro-lote** y qué pasa cuando se acaba (bloque 6).

**De Marta**

- **Precio de la bolsa extra,** antes del 15 de enero de 2027. Aquí no se dice, pero el paso 2 tiene que enseñarlo (bloques 4 y 5).
