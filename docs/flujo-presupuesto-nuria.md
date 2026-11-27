# Flujo de usuario: «Nos encuentra y pide presupuesto» — Nuria

**Proto-persona:** Nuria coordina las compras de una oficina de 22 personas. Puede comparar proveedores y pedir propuestas, pero **administración aprueba el gasto**.
**Qué quiere:** café suficiente, un coste mensual que pueda explicar y un contacto claro cuando falle la máquina.
**Qué la frena:** que le pidan estimar el consumo antes de hablar con alguien, que no quede claro qué cubre el mantenimiento y descubrir la fianza y la permanencia al final.
**Plan objetivo:** Pro con máquina (desde 89 €/mes, 12 meses, sin fianza), comparado con Pro solo café si la oficina conserva su máquina.
**Fuentes:** [Brief v2](Brief%20de%20Proyecto%20Web_%20Club%20de%20Café.md), [proto-personas](Tres%20proto-personas%20para%20el%20club%20del%20tostadero.md) y [mapa del sitio](mapa-del-sitio.mmd) (ya actualizado con el [flujo de Laura](flujo-suscripcion-laura.md)).

> A diferencia de Laura y Diego, Nuria **no se suscribe en la web**: pide un presupuesto. El flujo web termina en el envío del formulario, pero la conversión real (la oficina firmada) ocurre después, fuera de la web. Por eso el flujo incluye también esa parte, en lo que afecta al diseño.

---

## 0. Punto de entrada: Google → landing «Café para oficinas»

Nuria no busca una marca, busca una solución: «café para oficinas con máquina [ciudad]», «alquiler máquina café oficina sin fianza». Lo más probable es que llegue **desde Google, en el ordenador del trabajo**, directamente a la landing del Pro.

**Entradas alternativas:**
- Recomendación de otra empresa o de un compañero → portada → «Café para oficinas».
- Un compañero de la oficina que ya es socio del club le pasa el enlace.
- Instagram → portada → acceso visible a «Café para oficinas».

> ⚠ **Abandono si la landing no aparece o no menciona su zona.** Si la búsqueda lleva a la portada del club (planes domésticos) o la landing no nombra la provincia en la que hay servicio técnico, cree que no es para ella. La provincia sigue pendiente de confirmar en el brief.

> ⚠ **Abandono por parecer un servicio doméstico.** Si llega a la portada y solo ve «Elige tu café» con bolsas de 250 g, no ve el acceso a oficinas y se va. El brief pide un acceso directo y visible desde la portada.

---

## 1. Landing «Café para oficinas»

**Lo que ve, en este orden:**
1. **Propuesta:** «Café de especialidad para tu oficina, con máquina y mantenimiento incluidos».
2. **Las dos modalidades lado a lado:**
   - **Pro con máquina:** desde 89 €/mes · máquina, café, consumibles y mantenimiento · **compromiso de 12 meses** · **sin fianza** · asistencia técnica en **48 h laborables** · solo en [provincia].
   - **Pro solo café:** para oficinas que ya tienen máquina o están fuera de [provincia] · por presupuesto · **sin permanencia**.
3. **Qué cubre el mantenimiento:** una lista concreta (revisiones, averías, piezas, descalcificación… a confirmar con Guadua) y qué no cubre.
4. **Cómo funciona:** pides presupuesto → te llamamos o escribimos en [plazo] → recibes la propuesta → instalamos la máquina.
5. **Formulario de presupuesto.**
6. FAQ del Pro y enlace a las condiciones del Pro.

**Decisión de Nuria:**
| Opción | Camino |
|---|---|
| Las condiciones le encajan | → baja al formulario |
| Quiere saber qué cubre el mantenimiento | → lista de cobertura y FAQ del Pro → vuelve |
| Necesita pasárselo a administración antes de pedir nada | → **descarga o comparte las condiciones** (PDF o enlace) → vuelve otro día |
| Compara con su proveedor actual | → condiciones del Pro → vuelve o se va |
| No le encaja (permanencia, precio) | → Sale |

> ⚠ **Abandono por condiciones escondidas.** Es su freno principal. Si «12 meses» y «sin fianza» solo aparecen en la letra pequeña o después del formulario, desconfía. Tienen que estar visibles **antes** del formulario, como pide el brief.

> ⚠ **Abandono por un mantenimiento vago.** «Mantenimiento incluido» sin detalle es justo lo que la frena («que no quede claro qué cubre»). Necesita una lista que pueda enseñar a administración.

> ⚠ **Abandono por no tener nada que enseñar a administración.** Nuria no decide sola. Si no puede llevarse un resumen de las condiciones, tiene que hacer capturas o reescribirlo, y la propuesta se enfría.

> ⚠ **Abandono por no poder comparar.** El «desde 89 €» da una referencia para la opción con máquina, pero Pro solo café no tiene ningún precio orientativo. Si quiere comparar ambas opciones, no puede hasta recibir la propuesta.

---

## 2. Formulario de presupuesto

**Campos (los del brief, y ninguno más):**
1. **Código postal** de la oficina.
2. **Número de personas.**
3. **¿Ya tenéis máquina?** Sí / No.
4. **Consumo aproximado**, con la opción **«No lo sé»** (seleccionada por defecto o igual de visible que las demás).
5. Datos de contacto: nombre, empresa, email y teléfono.

**Lógica según el código postal y la máquina:**
| Situación | Lo que se le propone |
|---|---|
| Dentro de la provincia y sin máquina | Pro con máquina |
| Dentro de la provincia y con máquina | Pro solo café, con la opción de cambiar a máquina |
| Fuera de la provincia (en la península) | Mensaje: «En tu zona solo podemos ofrecerte Pro solo café» → sigue el formulario |
| Fuera de la península | Mensaje: «Por ahora solo enviamos a la península» → opción de dejar el email |

**Decisión de Nuria:**
| Opción | Camino |
|---|---|
| Rellena y envía | → confirmación |
| Elige «No lo sé» en consumo | → «No pasa nada: lo calculamos con el número de personas» → envía |
| Fuera de la provincia | → ve que solo hay Pro solo café → decide si le sigue interesando |
| El formulario le parece largo o le pide datos que no tiene | → Sale |

> ⚠ **Abandono por la pregunta de consumo.** Si el campo de consumo pide «kilos al mes» como obligatorio, o «No lo sé» parece una respuesta de segunda, es exactamente su freno: «que le pidan estimar el consumo antes de hablar con alguien».

> ⚠ **Abandono por un aviso de provincia tardío.** Si el mensaje de «en tu zona solo hay Pro solo café» aparece después de enviar el formulario, siente que ha perdido el tiempo. Debe aparecer en cuanto escribe el código postal.

> ⚠ **Abandono por datos de más.** CIF, dirección de facturación o número de cafés al día no hacen falta para iniciar la conversación. Cada campo extra es una razón para dejarlo para otro día.

---

## 3. Confirmación de la solicitud

**Pantalla:**
- «Hemos recibido tu solicitud.»
- **Qué pasa ahora y cuándo:** «Te escribimos o llamamos en [plazo]».
- Un resumen de lo que ha enviado y la modalidad propuesta.
- Un recordatorio de las condiciones clave (12 meses, sin fianza, mantenimiento y 48 h).
- Contacto directo por si tiene prisa.

**Email de confirmación** con lo mismo, para poder reenviarlo a administración.

> ⚠ **Abandono por silencio.** Si la pantalla solo dice «Gracias» sin plazo, y la respuesta tarda, Nuria pide presupuesto a otro proveedor mientras espera. El plazo de respuesta no está definido en el brief.

---

## 4. Fuera de la web: propuesta, aprobación y alta

No son pantallas del sitio, pero el diseño tiene que prepararlas porque condicionan la conversión.

1. **Contacto del tostadero** (llamada o email) para ajustar el consumo.
2. **Propuesta** con precio mensual, condiciones y lo que cubre el mantenimiento, en un formato **que Nuria pueda reenviar a administración sin reescribir nada**.
3. **Aprobación de administración.**
   - Aprobada → acepta la propuesta → contrato → instalación de la máquina.
   - Dudas → vuelve a hablar con el tostadero.
   - Rechazada → fin, o se le ofrece Pro solo café.
4. **Alta como cliente Pro:** acceso a su cuenta con **pedidos y facturas**. Los cambios de contrato se gestionan directamente con el tostadero.
5. **Avería:** sabe a quién llamar y que la asistencia es en 48 h laborables.

> ⚠ **Abandono por descubrir condiciones nuevas en la propuesta.** Si en la propuesta aparece algo que la web no decía (un coste de instalación, una fianza, una permanencia distinta), pierde la confianza y administración no lo aprueba. La web y la propuesta tienen que decir lo mismo.

> ⚠ **Abandono por la espera de la aprobación.** Entre la propuesta y la aprobación pueden pasar semanas. Sin un recordatorio o un contacto claro, la propuesta se olvida.

---

## Diagrama del flujo

```mermaid
flowchart TD
    GOO["Google<br/>café para oficinas"] --> LAND
    REC["Recomendación"] --> HOME["Portada"]
    IG["Instagram"] --> HOME
    HOME -->|"Café para oficinas<br/>⚠ si no se ve"| LAND

    LAND["Landing Café para oficinas<br/>condiciones antes del formulario<br/>⚠ provincia sin nombrar"] --> D1{"¿Le encaja?"}
    D1 -->|"Qué cubre el mantenimiento"| MANT["Cobertura y FAQ Pro<br/>⚠ si es vaga"]
    MANT --> D1
    D1 -->|"Consultar con administración"| PDF["Descargar o compartir condiciones"]
    PDF -.->|"vuelve otro día"| LAND
    D1 -->|"Permanencia o precio"| FUERA(["Abandona"])
    D1 -->|"Pedir presupuesto"| FORM

    FORM["Formulario<br/>CP, personas, máquina, consumo"] --> D2{"¿Código postal?"}
    D2 -->|"En la provincia"| MAQ{"¿Tiene máquina?"}
    MAQ -->|"No"| CONM["Propuesta: Pro con máquina"]
    MAQ -->|"Sí"| SOLO["Propuesta: Pro solo café"]
    D2 -->|"Fuera de la provincia"| SOLOF["Solo Pro solo café<br/>⚠ si se avisa tarde"]
    D2 -->|"Fuera de la península"| NOPEN["Solo península<br/>dejar email"]
    NOPEN --> FUERA
    SOLOF --> CONS
    CONM --> CONS
    SOLO --> CONS

    CONS{"¿Consumo?<br/>⚠ si es obligatorio"} -->|"Lo sabe"| ENVIA
    CONS -->|"No lo sé"| ENVIA["Envía la solicitud"]

    ENVIA --> OK["Confirmación<br/>qué pasa y cuándo<br/>⚠ sin plazo"]
    OK --> MAIL["Email de confirmación<br/>reenviable"]
    MAIL --> CONT["Contacto del tostadero"]
    CONT --> PROP["Propuesta reenviable<br/>⚠ condiciones distintas a la web"]
    PROP --> D3{"¿Administración aprueba?"}
    D3 -->|"Dudas"| CONT
    D3 -->|"No"| FUERA
    D3 -->|"Sí"| CONTR["Contrato e instalación"]
    CONTR --> CUENTA["Cuenta Pro<br/>pedidos y facturas"]
    CUENTA --> AVE["Avería: asistencia en 48 h"]

    classDef riesgo fill:#FFF4E5,stroke:#C26B00,stroke-width:2px,color:#2C1E16
    classDef salida fill:#F2F2F2,stroke:#8C8C8C,color:#6E6259
    classDef fuera fill:#EEF3F0,stroke:#5F7F6B,stroke-width:1.5px,color:#2C1E16
    class LAND,MANT,SOLOF,CONS,OK,PROP riesgo
    class FUERA,NOPEN salida
    class CONT,PROP,CONTR fuera
```

---

## Lo que este flujo necesita y no está en el mapa del sitio

El mapa ya tiene «4. Café para oficinas» con el formulario, las dos modalidades (4.1 y 4.2), «Mi cuenta» y las condiciones del Pro dentro de la página legal. Para Nuria faltan:

**Pantallas**
1. **Confirmación de la solicitud de presupuesto**, con el plazo de respuesta y el resumen de lo enviado.
2. **Aviso «en tu zona solo Pro solo café»**, que el brief describe pero no está en el mapa.
3. **Aviso «solo península»** dentro del formulario Pro (el 5.2 actual cuelga del checkout doméstico).
4. **Cuenta del cliente Pro: pedidos y facturas.** El nodo 6 nombra a Nuria, pero no hay una vista distinta para el cliente Pro.
5. **Contacto de asistencia técnica** (cómo avisar de una avería y en qué plazo). No aparece en ningún sitio del mapa.

**Elementos dentro de pantallas**
6. **Lista de qué cubre (y qué no) el mantenimiento** en la landing.
7. **Comparativa de las dos modalidades lado a lado**, con la lógica según el código postal y la máquina.
8. **«Cómo funciona» del Pro** (pedir → respuesta en [plazo] → propuesta → instalación).
9. **Condiciones descargables o compartibles** para administración (PDF o enlace).
10. **FAQ del Pro** dentro de la landing (la 8 es general).
11. **Opción «No lo sé» en consumo**, con un texto que la tranquilice.

**Fuera de la web**
12. **Email de confirmación de la solicitud**, reenviable a administración.
13. **Plantilla de propuesta** coherente con la web, en un formato que se pueda reenviar.
14. *(Opcional)* **Recordatorio** si la propuesta lleva tiempo sin respuesta.

---

## Incoherencias y pendientes para Marta

- **Provincia del servicio técnico.** Sigue pendiente en el brief. Bloquea los textos de la landing, la validación del código postal y el SEO local («café para oficinas en [ciudad]»).
- **Precio de Pro solo café.** Sigue pendiente. Sin una referencia orientativa, Nuria no puede comparar las dos modalidades. ¿Se puede dar un «desde»?
- **Plazo de respuesta.** El brief no dice en cuánto tiempo contesta el tostadero a una solicitud. Hace falta para la confirmación.
- **Qué cubre el mantenimiento.** El brief dice «mantenimiento incluido», pero no qué incluye. Hace falta una lista concreta.
- **Costes de instalación o retirada.** El brief no los menciona. Si existen, tienen que estar en la landing antes del formulario.
- **Qué pasa al acabar los 12 meses.** ¿Se renueva solo, pasa a mensual, se retira la máquina? No está en el brief y es una pregunta típica de administración.
- **Cómo se acepta la propuesta.** ¿Firma en papel, email o desde la web? Define si hace falta una pantalla de aceptación.
- **Canal de asistencia técnica.** ¿Teléfono, email o formulario en la cuenta Pro?
