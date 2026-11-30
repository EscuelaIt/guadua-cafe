# Paleta de color para web · Guadua Café

> Documento de la guía de marca. Desarrolla la paleta de la [dirección final · Tueste de lunes, versión de casa](direccion-final-tueste-de-lunes.md) para usarla en la web.

## Punto de partida

La web es oscura y cálida: fondos de café tostado, texto en arena y nunca blanco ni negro puro. El color se usa con moderación. La terracota es solo para la acción principal, la panela para fechas y dibujos, y el resto lo hacen la tipografía y el espacio.

Respecto a la dirección final hay un ajuste: **la terracota se aclara un poco** (de `#D4573F` a `#E26A4E`). Con el tono original, el texto del botón se quedaba en 4,1:1 y solo cumplía AA como texto grande. Con el nuevo llega a 5,1:1, así que el botón se lee bien a cualquier tamaño y sigue siendo la misma cereza terracota.

## 1. La paleta

### Colores de marca

| Rol | Nombre | Hex | Para qué se usa |
|---|---|---|---|
| **Principal** | Cereza terracota | `#E26A4E` | **Solo** el botón principal de cada pantalla («Elige tu café», «Suscribirme», «Confirmar cambios»). No se usa en precios, fechas, etiquetas ni textos. |
| **Secundario** | Panela | `#C99A3B` | Fecha de tueste, sábado límite, dibujos a mano de las cafeteras, subrayado de enlaces, borde del botón secundario y anillo de foco. |
| **Acento** | Verde hoja | `#7C9A62` | Detalles de origen y arraigo: datos de finca y región en la ficha de cada café, sello de lote y página del tostadero. En poca cantidad y nunca en mensajes de estado. |

### Neutros

| Rol | Nombre | Hex | Para qué se usa |
|---|---|---|---|
| **Fondo** | Tostado oscuro | `#241D18` | Fondo general de la web. Es también el color del texto del botón principal. |
| **Superficie** | Grano | `#30271F` | Tarjetas, tablas de planes, ficha de café, área de socio, menús y modales. |
| **Texto** | Arena | `#E4D9C6` | Texto principal, titulares y precios. Nunca se usa como fondo. |

Como apoyo del texto se mantiene **Arena apagada** (`#B5A891`) para texto secundario, notas, etiquetas de formulario y líneas finas. No cuenta como color de la paleta, es una variante de Arena.

### Estados

| Rol | Nombre | Hex | Para qué se usa |
|---|---|---|---|
| **Éxito** | Brote | `#8DB872` | Suscripción activa, cambio guardado, pedido enviado. |
| **Aviso** | Maíz | `#EBC15E` | Suscripción pausada, envío saltado, «quedan 2 días para cambiar el café de este mes». |
| **Error** | Grosella | `#EC7F86` | Errores de formulario, pago rechazado, suscripción cancelada. |

Por qué estos tonos:

- **Brote** es un verde de la misma familia que Verde hoja, pero más claro. Así «verde = todo bien» sigue funcionando y no se confunde con los datos de origen.
- **Maíz** es más claro y amarillo que Panela, para que un aviso no se lea como una fecha de tueste.
- **Grosella** tira a rosa y se separa de la terracota. Un error nunca se tiene que parecer al botón de comprar, y el rojo-naranja queda reservado para la acción.
- Los estados **nunca van solos**. Siempre llevan icono de línea fina y texto («Pausada hasta el 12 de enero»), para quien no distinga bien los colores.

## 2. Combinaciones de texto y fondo

Ratios calculados con la fórmula de contraste de WCAG 2.1. Referencias: **AA** pide 4,5:1 para texto normal y 3:1 para texto grande (19 px en negrita o 24 px) y elementos de interfaz. **AAA** pide 7:1.

### Texto general

| Texto | Fondo | Contraste | Nivel | Uso |
|---|---|---|---|---|
| Arena `#E4D9C6` | Tostado oscuro `#241D18` | 11,9:1 | AAA | Texto principal, titulares y precios |
| Arena `#E4D9C6` | Grano `#30271F` | 10,5:1 | AAA | Texto dentro de tarjetas y tablas |
| Arena apagada `#B5A891` | Tostado oscuro `#241D18` | 7,1:1 | AAA | Texto secundario y notas |
| Arena apagada `#B5A891` | Grano `#30271F` | 6,3:1 | AA | Notas en tarjetas y etiquetas de formulario |
| Panela `#C99A3B` | Tostado oscuro `#241D18` | 6,5:1 | AA | Fecha de tueste, sábado límite, enlaces destacados |
| Panela `#C99A3B` | Grano `#30271F` | 5,7:1 | AA | Fecha de tueste en la ficha y en el área de socio |
| Verde hoja `#7C9A62` | Tostado oscuro `#241D18` | 5,3:1 | AA | Datos de origen |
| Verde hoja `#7C9A62` | Grano `#30271F` | 4,6:1 | AA (justo) | Datos de origen en la ficha. Mejor en IBM Plex Mono a 16 px o más. |
| Tostado oscuro `#241D18` | Panela `#C99A3B` | 6,5:1 | AA | Sello pequeño «Tostado el lunes 1 dic.» |

### Estados

| Texto | Fondo | Contraste | Nivel |
|---|---|---|---|
| Brote `#8DB872` | Tostado oscuro / Grano | 7,3:1 / 6,4:1 | AAA / AA |
| Maíz `#EBC15E` | Tostado oscuro / Grano | 9,8:1 / 8,6:1 | AAA |
| Grosella `#EC7F86` | Tostado oscuro / Grano | 6,3:1 / 5,5:1 | AA |

Los mensajes de estado van como texto de color sobre el fondo o la superficie, con un borde izquierdo del mismo color. No se usan cajas rellenas de color.

### Combinaciones que no usamos

| Texto | Fondo | Contraste | Por qué |
|---|---|---|---|
| Arena `#E4D9C6` | Cereza terracota `#E26A4E` | 2,4:1 | No llega ni a texto grande. El botón lleva el texto en tostado oscuro. |
| Cereza terracota | Cualquier fondo, como texto | — | La terracota es solo para el botón. Como texto parecería una oferta. |
| Cualquier texto | Arena | — | La marca no usa fondos claros. |

## 3. El botón principal

| Elemento | Colores | Contraste | Qué consigue |
|---|---|---|---|
| Botón sobre el fondo | Cereza terracota sobre Tostado oscuro | 5,1:1 | Destaca claramente (para elementos de interfaz basta con 3:1). Es la única mancha de color vivo en la pantalla. |
| Botón sobre una tarjeta | Cereza terracota sobre Grano | 4,5:1 | Destaca también dentro de tablas de planes y fichas. |
| Texto del botón | Tostado oscuro sobre Cereza terracota | 5,1:1 | Cumple AA para texto normal. Recomendado en Figtree semibold a 17 px o más. |
| Hover y foco | Fondo `#EB7E60`, texto Tostado oscuro | 6,1:1 | Al pasar el ratón el botón se aclara un poco, sin cambiar de tono. El foco de teclado añade un anillo de 2 px en Panela separado 2 px del botón. |

Para que el botón principal siga destacando:

- Hay **un solo botón terracota por pantalla**, o por bloque si la página es larga.
- El **botón secundario** es de contorno: borde de 1,5 px en Panela, texto en Arena y fondo transparente.
- Ningún otro elemento grande usa colores vivos cerca del botón: ni fotos con rojos saturados ni etiquetas de color.

## 4. Variables CSS

```css
:root {
  /* Marca */
  --color-principal: #E26A4E;        /* Cereza terracota */
  --color-principal-hover: #EB7E60;
  --color-secundario: #C99A3B;       /* Panela */
  --color-acento: #7C9A62;           /* Verde hoja */

  /* Neutros */
  --color-fondo: #241D18;            /* Tostado oscuro */
  --color-superficie: #30271F;       /* Grano */
  --color-texto: #E4D9C6;            /* Arena */
  --color-texto-secundario: #B5A891; /* Arena apagada */

  /* Estados */
  --color-exito: #8DB872;            /* Brote */
  --color-aviso: #EBC15E;            /* Maíz */
  --color-error: #EC7F86;            /* Grosella */

  /* Botón principal */
  --boton-fondo: var(--color-principal);
  --boton-texto: var(--color-fondo);
}
```
