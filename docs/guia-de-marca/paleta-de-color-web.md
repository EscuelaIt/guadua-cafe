# Paleta de color para web · Guadua Café

> Documento de la guía de marca y **referencia única de color**: si otro documento no coincide con este, manda este. Versión visual: [colores.html](colores.html). Parte de la [dirección final · Tueste de lunes, versión de casa](direccion-final-tueste-de-lunes.md).

## Punto de partida

La web es **clara y cálida**: fondo crema de mesa de casa, texto en espresso y nunca blanco ni negro puro. Lo oscuro existe, pero en **bandas espresso** con intención (cabecera, pie, línea del mes, bloque de suscripción), no como fondo general.

La paleta parte de la propuesta del diseñador (Espresso, Crema, Terracota y Verde oliva) y la ordena con los **roles** de siempre: acción, secundario, acento, neutros y estados. Las variables CSS nombran el rol (para qué sirve) y la guía da a cada color un nombre de marca (cómo se llama). Así, si un tono cambia, el código no.

El color se usa con moderación. La terracota es solo para la acción que lleva a comprar, el oliva para el origen y los enlaces, la panela para las fechas, y el resto lo hacen la tipografía, el espresso y el espacio.

Proporción aproximada en una pantalla: **crema 65 %** (natural y honda), **espresso 25 %**, **oliva 5 %**, **terracota 3 %**, **panela 2 %**.

## 1. La paleta

### Colores de marca

| Rol | Nombre | Hex | Para qué se usa |
|---|---|---|---|
| **Acción** | Terracota cocida | `#80361E` | **Solo** lo que lleva a comprar: el botón principal de cada pantalla («Elige tu café», «Suscribirme», «Confirmar cambios»), el contador del carrito y la etiqueta «Recomendado». Nunca en precios, fechas, titulares ni textos. Hover `#6A2C19`, pulsado `#5E2716`. |
| **Secundario** | Verde oliva | `#55612D` | El «de dónde»: datos de finca y región, sello de lote, antetítulos, subrayado de enlaces y varas del logotipo. Nunca en botones ni en mensajes de estado. |
| **Acento** | Panela | `#E2B95C` | El «cuándo»: **relleno** del sello de fecha de tueste y del sábado límite, siempre con texto espresso encima. Sobre bandas espresso, también fechas, punto activo de la línea del mes y dibujos a mano. **Nunca como texto ni como línea sobre crema.** Única excepción: el trazo de pincel bajo «envío incluido», en el titular de la portada. |

**Diciembre de 2026:** la panela se aclara de `#C99A3B` a `#E2B95C`. Con el tono anterior, el texto espresso del sello de fecha y del trazo no contrastaba lo suficiente (6,3:1). El nuevo tono mantiene el amarillo y sube a 8,8:1.

¿Por qué la panela, si el diseñador no la incluía? Porque separa dos cosas que la marca quiere contar por separado: **cuándo** se tuesta (panela) y **de dónde** viene (oliva). Si las dos van en oliva, la fecha de tueste, que es el mensaje más propio de Guadua, se pierde entre los datos de origen.

### Neutros

| Rol | Nombre | Hex | Para qué se usa |
|---|---|---|---|
| **Fondo** | Crema natural | `#F3EADA` | Fondo general de la web. Texto sobre el botón principal y sobre las bandas espresso. Nunca se sustituye por blanco. |
| **Superficie** | Crema honda | `#E8DAC2` | Tarjetas, tablas de planes, ficha de café, área de socio, formularios, menús y modales. |
| **Texto** | Espresso | `#2B1D16` | Texto principal, titulares, precios, iconos, dibujos a mano sobre crema, logotipo en una tinta, anillo de foco y borde del botón secundario. |
| **Fondo oscuro** | Espresso | `#2B1D16` | Las bandas: cabecera, pie, línea del mes y bloque de suscripción. Mismo color que el texto, con otra variable para que el código diga qué está haciendo. |

Como apoyo del texto se mantiene **Espresso suave** (`#64503F`) para texto secundario, notas, etiquetas de formulario y líneas finas. No cuenta como color de la paleta: es una variante de Espresso.

### Variantes para bandas espresso

Sobre espresso, la terracota cocida y el oliva no se leen (1,9:1 y 2,4:1). Por eso cada rol tiene su versión **sobre oscuro**. No son colores nuevos de la paleta, sino el mismo rol aclarado.

| Rol | Nombre | Hex | Para qué se usa |
|---|---|---|---|
| Acción sobre oscuro | Terracota clara | `#E59876` | Botón principal dentro de una banda, con texto espresso. Hover `#EAA584`. |
| Secundario sobre oscuro | Oliva claro | `#A3AD6B` | Origen, antetítulos y enlaces dentro de una banda. |
| Acento sobre oscuro | Panela | `#E2B95C` | La panela no cambia: sobre espresso funciona como texto (8,8:1). |
| Texto sobre oscuro | Crema natural | `#F3EADA` | Texto, titulares y varas del logotipo dentro de una banda. |

### Estados

| Rol | Nombre | Hex | Para qué se usa |
|---|---|---|---|
| **Éxito** | Cafetal | `#2D6544` | Suscripción activa, cambio guardado, pedido enviado. |
| **Aviso** | Miel | `#7E520A` | Suscripción pausada, envío saltado, «quedan 2 días para cambiar el café de este mes». |
| **Error** | Grosella | `#9A2D48` | Errores de formulario, pago rechazado, suscripción cancelada. |

Por qué estos tonos:

- **Cafetal** es un verde más frío y profundo que el oliva. «Verde = todo bien» sigue funcionando y no se confunde con los datos de origen.
- **Miel** es un ocre oscuro que se lee como texto. La panela nunca es texto sobre crema, así que un aviso no se confunde con una fecha de tueste.
- **Grosella** tira a vino y se separa de la terracota. Un error nunca se tiene que parecer al botón de comprar.
- Los estados **nunca van solos**. Siempre llevan icono de línea fina y texto («Pausada hasta el 12 de enero»), para quien no distinga bien los colores.

## 2. Combinaciones de texto y fondo

Ratios calculados con la fórmula de contraste de WCAG 2.1. Referencias: **AA** pide 4,5:1 para texto normal y 3:1 para texto grande (19 px en negrita o 24 px) y elementos de interfaz. **AAA** pide 7:1.

### Texto general

| Texto | Fondo | Contraste | Nivel | Uso |
|---|---|---|---|---|
| Espresso `#2B1D16` | Crema natural `#F3EADA` | 13,6:1 | AAA | Texto principal, titulares y precios |
| Espresso `#2B1D16` | Crema honda `#E8DAC2` | 11,8:1 | AAA | Texto dentro de tarjetas y tablas |
| Espresso suave `#64503F` | Crema natural | 6,4:1 | AA | Texto secundario y notas |
| Espresso suave `#64503F` | Crema honda | 5,5:1 | AA | Notas en tarjetas y etiquetas de formulario |
| Verde oliva `#55612D` | Crema natural | 5,6:1 | AA | Origen, antetítulos, enlaces |
| Verde oliva `#55612D` | Crema honda | 4,9:1 | AA | Datos de origen en la ficha |
| Espresso `#2B1D16` | Panela `#E2B95C` | 8,8:1 | AAA | Sello «Tostado el lunes 7 dic.» y sábado límite |

### Sobre bandas espresso

| Texto | Fondo | Contraste | Nivel | Uso |
|---|---|---|---|---|
| Crema natural `#F3EADA` | Espresso `#2B1D16` | 13,6:1 | AAA | Texto y titulares en cabecera, pie y bandas |
| Oliva claro `#A3AD6B` | Espresso | 6,8:1 | AA | Origen y antetítulos en bandas |
| Panela `#E2B95C` | Espresso | 8,8:1 | AAA | Fechas, línea del mes y dibujos a mano en bandas |
| Espresso | Terracota clara `#E59876` | 7,0:1 | AAA | Texto del botón principal dentro de una banda |

### Estados

| Texto | Fondo | Contraste | Nivel |
|---|---|---|---|
| Cafetal `#2D6544` | Crema natural / Crema honda | 5,8:1 / 5,0:1 | AA |
| Miel `#7E520A` | Crema natural / Crema honda | 5,7:1 / 4,9:1 | AA |
| Grosella `#9A2D48` | Crema natural / Crema honda | 6,2:1 / 5,4:1 | AA |

Los mensajes de estado van como texto de color sobre la superficie, con un borde izquierdo del mismo color. No se usan cajas rellenas de color.

### Combinaciones que no usamos

| Texto | Fondo | Contraste | Por qué |
|---|---|---|---|
| Panela | Crema natural / Crema honda | 1,6:1 / 1,4:1 | No se lee. La panela sobre crema es solo relleno, con texto espresso encima. |
| Terracota cocida | Espresso | 1,9:1 | Dentro de una banda se usa Terracota clara. |
| Verde oliva | Espresso | 2,4:1 | Dentro de una banda se usa Oliva claro. |
| Terracota cocida | Cualquier fondo, como texto | — | La terracota es solo para la acción. Como texto parecería una oferta. |
| Cualquier color | Blanco `#FFFFFF` | — | La marca no usa blanco. El fondo más claro es Crema natural. |

## 3. El botón principal

Tiene que dar confianza antes que llamar la atención. Un rojo vivo se asocia a alerta, oferta o error, así que la terracota se «cuece»: más profunda, menos roja y con el texto crema en 7,1:1.

| Elemento | Colores | Contraste | Qué consigue |
|---|---|---|---|
| Botón sobre el fondo | Terracota cocida sobre Crema natural | 7,1:1 | Es la única mancha de color intenso de la pantalla. |
| Botón sobre una tarjeta | Terracota cocida sobre Crema honda | 6,2:1 | Destaca también en tablas de planes y fichas. |
| Texto del botón | Crema natural sobre Terracota cocida | 7,1:1 | AAA. Figtree semibold a 18 px. |
| Hover y pulsado | `#6A2C19` y `#5E2716`, texto crema | 8,9:1 y 9,9:1 | El botón **se oscurece**, nunca se aclara. |
| Foco | Anillo Espresso de 2 px, separado 2 px | 13,6:1 | Sobre bandas, el anillo es crema. |
| Desactivado | Fondo Crema honda, texto Espresso suave | 5,5:1 | Sin terracota: si no se puede pulsar, no vende. |
| Botón en una banda | Terracota clara `#E59876`, texto Espresso | 7,0:1 | Hover `#EAA584`. |

Para que el botón principal siga destacando:

- Hay **un solo botón terracota por pantalla**, o por bloque si la página es larga.
- El **botón secundario** es de contorno: borde de 1,5 px en Espresso, texto Espresso y fondo transparente. En bandas, borde y texto crema.
- Medidas: 52 px de alto mínimo, 28 px de margen lateral, texto que dice lo que pasa al pulsar («Suscribirme · 14 €/mes»).
- En los botones que cobran, una **línea de tranquilidad** debajo («Sin permanencia · pausa o cancela cuando quieras»), en Figtree 14 px y Espresso suave.
- Ningún otro elemento grande usa colores vivos cerca del botón: ni fotos con rojos saturados ni etiquetas de color.

## 4. El color en el logotipo

| Versión | Varas | Nudo | Nombre |
|---|---|---|---|
| **Principal, sobre crema** | Verde oliva `#55612D` | Terracota cocida `#80361E` | Espresso `#2B1D16` |
| Sobre espresso | Crema natural `#F3EADA` | Terracota clara `#E59876` | Crema natural |
| Una tinta | Espresso | Espresso | Espresso |

El nudo terracota es la única excepción a «la terracota solo vende»: es el guiño comercial del logotipo y no compite con el botón por tamaño. El favicon usa la versión principal sobre una baldosa Crema natural.

## 5. Variables CSS

```css
:root {
  /* Marca */
  --color-accion: #80361E;            /* Terracota cocida */
  --color-accion-hover: #6A2C19;
  --color-accion-pulsado: #5E2716;
  --color-secundario: #55612D;        /* Verde oliva */
  --color-acento: #E2B95C;            /* Panela */

  /* Neutros */
  --color-fondo: #F3EADA;             /* Crema natural */
  --color-superficie: #E8DAC2;        /* Crema honda */
  --color-texto: #2B1D16;             /* Espresso */
  --color-texto-secundario: #64503F;  /* Espresso suave */
  --color-fondo-oscuro: #2B1D16;      /* Espresso, bandas */

  /* Variantes sobre bandas espresso */
  --color-accion-sobre-oscuro: #E59876;       /* Terracota clara */
  --color-accion-sobre-oscuro-hover: #EAA584;
  --color-secundario-sobre-oscuro: #A3AD6B;   /* Oliva claro */
  --color-texto-sobre-oscuro: #F3EADA;        /* Crema natural */

  /* Estados */
  --color-exito: #2D6544;             /* Cafetal */
  --color-aviso: #7E520A;             /* Miel */
  --color-error: #9A2D48;             /* Grosella */

  /* Botón principal */
  --boton-fondo: var(--color-accion);
  --boton-texto: var(--color-fondo);
  --foco: var(--color-texto);
}
```
