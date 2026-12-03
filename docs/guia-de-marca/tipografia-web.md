# Tipografía para web · Guadua Café

> Documento de la guía de marca. Desarrolla las fuentes de la [dirección final · Tueste de lunes, versión de casa](direccion-final-tueste-de-lunes.md) para usarlas en la web. Va junto a la [paleta de color para web](paleta-de-color-web.md). Versión visual: [tipografia.html](tipografia.html).

## Punto de partida

La dirección final validada por Marta usa **tres** fuentes, todas de Google Fonts:

| Fuente | Papel | Por qué |
|---|---|---|
| **Bricolage Grotesque** | Titulares y cifras grandes («14 €», «Lunes») | Tiene carácter sin sonar a cadena. Es la voz de la etiqueta de lote. |
| **Figtree** | Texto corrido, interfaz, botones y microcopy | Sans humanista y redondeada. Suaviza el tono y hace cómodo el texto de ayuda. |
| **IBM Plex Mono** | Datos de lote (origen, proceso, tueste, fecha) y tablas de planes | Fina y de ancho fijo, como una etiqueta. Alinea las cifras sin depender de cifras tabulares. |

Reglas generales:

- Bricolage Grotesque **nunca baja de 22 px**. Por debajo pierde su gracia y se lee peor que Figtree.
- IBM Plex Mono **solo para datos**, nunca para frases. Si algo se lee como una frase, va en Figtree.
- El texto va siempre en Espresso o Espresso suave sobre Crema natural o Crema honda. Nada de pesos finos (300 o menos): sobre crema los trazos finos pierden contraste y, en tamaños pequeños, el texto se ve lavado.
- Titulares y precios van en Espresso. Antetítulos y datos de origen, en Verde oliva. La fecha de tueste («Tostado el lunes 7 dic.») va en un sello Panela con texto Espresso. Los colores están en la [paleta de color para web](paleta-de-color-web.md).

## 1. Pesos

Máximo tres pesos por fuente.

### Bricolage Grotesque

| Peso | Nombre | Para qué |
|---|---|---|
| **500** | Medium | H3 y subtítulos de bloque |
| **600** | SemiBold | H1 y H2. Es el peso «de la marca» |
| **700** | Bold | Cifras grandes: precios («14 €»), día de tueste («Lunes»), pasos 1·2·3 |

Bricolage Grotesque es variable y tiene eje de **tamaño óptico** (`opsz` 12–96). Con `font-optical-sizing: auto` (es el valor por defecto) el navegador ajusta el dibujo al tamaño: más abierto en H3 y más apretado y expresivo en H1. No hace falta tocar nada.

### Figtree

| Peso | Nombre | Para qué |
|---|---|---|
| **400** | Regular | Texto corrido, descripciones, microcopy de ayuda, texto pequeño |
| **500** | Medium | Menú, etiquetas de formulario, énfasis dentro del texto, enlaces |
| **600** | SemiBold | Botones (obligatorio en el botón principal, ver la paleta), `<strong>`, antetítulos en mayúsculas |

### IBM Plex Mono

| Peso | Nombre | Para qué |
|---|---|---|
| **400** | Regular | Datos de lote: origen, finca, proceso, altitud, tueste, fecha |
| **500** | Medium | Cifras de las tablas de planes y cabeceras de tabla |

Con dos pesos basta. El 300 (Light) queda descartado: a tamaño de dato es demasiado fino y sobre crema se ve gris y lavado.

## 2. Escala de tamaños

En píxeles. «Móvil» es el valor a 375 px de ancho y «Escritorio» el valor a partir de 1280 px. Los titulares y las cifras crecen de forma fluida entre los dos anchos con `clamp()`. El texto, el texto pequeño y los botones cambian de un salto a partir de 1024 px (ver las variables CSS).

| Estilo | Fuente y peso | Móvil | Escritorio | Altura de línea | Espaciado |
|---|---|---|---|---|---|
| **H1** | Bricolage 600 | 40 px | 64 px | 1,05 | −0,02 em |
| **H2** | Bricolage 600 | 30 px | 44 px | 1,1 | −0,01 em |
| **H3** | Bricolage 500 | 22 px | 28 px | 1,2 | 0 |
| **Texto** | Figtree 400 | 17 px | 18 px | 1,6 | 0 |
| **Texto pequeño** | Figtree 400 | 14 px | 15 px | 1,5 | 0,01 em |
| **Botones** | Figtree 600 | 18 px | 18 px | 1,2 | 0,01 em |

Estilos de apoyo (no son parte de la escala, pero aparecen en la web):

| Estilo | Fuente y peso | Móvil | Escritorio | Altura de línea |
|---|---|---|---|---|
| Cifra grande (precio) | Bricolage 700 | 40 px | 56 px | 1 |
| Datos de lote | Plex Mono 400 | 15 px | 16 px | 1,5 |
| Antetítulo | Figtree 600, mayúsculas, +0,12 em | 13 px | 13 px | 1,4 |

Por qué estos números:

- **Texto a 17–18 px.** La base de 16 px del navegador se queda pequeña para leer con comodidad textos largos (la historia de la finca, las condiciones) y para Nuria, que lee las condiciones con calma. 17 px en móvil ya es la base que usa `colores.html`.
- **Botones a 18 px en todos los tamaños.** La paleta pide Figtree semibold a 18 px en el botón principal, también en móvil: es la acción más importante de la pantalla. En móvil el botón ocupa todo el ancho y mide al menos 52 px de alto.
- **Texto pequeño nunca por debajo de 14 px.** Es para notas («envío incluido», «puedes pausarla cuando quieras»). Lo que importa no va en pequeño.
- **Saltos entre niveles claros.** En escritorio cada nivel es aproximadamente 1,5 veces el anterior. En móvil el salto se reduce (≈1,35) para que un H1 no ocupe media pantalla.

## 3. Altura de línea

| Tipo de texto | Altura de línea | Notas |
|---|---|---|
| **Titulares** (H1, H2) | **1,05–1,1** | Bricolage tiene mayúsculas y ascendentes cortos. Con más interlineado los titulares de dos líneas se separan y parecen dos frases. |
| Subtítulos (H3) | 1,2 | Suelen ser de una o dos líneas y conviven con texto. |
| **Texto corrido** | **1,6** | Lectura cómoda: con líneas largas, el aire ayuda a encontrar el principio de la siguiente. Ancho de línea entre 60 y 72 caracteres (`max-width: 66ch`). |
| Texto pequeño y datos | 1,5 | Algo más apretado porque son líneas cortas. |
| Botones | 1,2 | Una sola línea. La altura la da el relleno, no el interlineado. |

## 4. Ñ, tildes, ¿ y ¡

### Resultado

Las **tres** fuentes incluyen todos los caracteres del español. Los tres juegos de Google Fonts cubren el bloque **Latin-1** completo (U+0000–00FF), que es donde están:

| Caracteres | Bricolage Grotesque | Figtree | IBM Plex Mono |
|---|---|---|---|
| ñ Ñ | Sí | Sí | Sí |
| á é í ó ú Á É Í Ó Ú | Sí | Sí | Sí |
| ü Ü (pingüino, cigüeña) | Sí | Sí | Sí |
| ¿ ¡ | Sí | Sí | Sí |
| « » (comillas latinas, que usa la marca) | Sí | Sí | Sí |
| º ª (1.º, 2.ª) | Sí | Sí | Sí |
| € | Sí | Sí | Sí |

Comprobado de dos formas: en la ficha de cada fuente en Google Fonts y renderizando cada carácter en el navegador con la fuente cargada desde Google Fonts. `tipografia.html` repite esa comprobación en vivo cada vez que se abre.

### Cómo verificarlo en Google Fonts

1. **Probar con una frase real.** Abre la fuente en [fonts.google.com](https://fonts.google.com) (por ejemplo, `fonts.google.com/specimen/Figtree`) y escribe en el campo de vista previa: `¿Añadimos el café del mes? ¡Sí! Pingüino, 1.ª ronda, 14 €`. Si algún carácter sale con otro dibujo (normalmente más fino o con otra anchura), la fuente no lo tiene y el navegador está usando una de reserva.
2. **Mirar la pestaña «Glyphs».** En la ficha de la fuente, abre la pestaña de glifos y busca el bloque *Latin-1 Supplement*. Ahí deben aparecer Ñ ñ, las vocales con tilde, Ü ü, ¿ y ¡.
3. **Filtrar por idioma.** En el buscador de Google Fonts, en *Filters → Language*, elige *Spanish / Español*. Solo aparecen las fuentes que lo soportan. Las tres de la marca salen en la lista.
4. **Revisar el CSS que se descarga.** Abre la URL de la hoja de estilos (la de la sección 6) en el navegador. Cada bloque `@font-face` tiene un `unicode-range`. El subconjunto `/* latin */` incluye `U+0000-00FF`, que cubre todos los caracteres de la tabla, y `U+20AC` (€).

Un aviso práctico: si alguna vez se carga la fuente con el parámetro `&text=` (para cargar solo unos caracteres) o con un subconjunto a mano, hay que **incluir siempre** `ñÑáéíóúÁÉÍÓÚüÜ¿¡«»€`. Es el fallo más habitual con las ñ.

## 5. Legibilidad en tamaños pequeños

| Fuente | ¿Problemas en pequeño? | Qué hacemos |
|---|---|---|
| **Bricolage Grotesque** | Sí, por debajo de 20 px. Sus terminales recortados y sus formas estrechas se emborronan. | No se usa en pequeño. El mínimo es 22 px (H3). En tamaños pequeños siempre va Figtree. |
| **Figtree** | No. Ojo grande, formas abiertas y buen espaciado. Se lee bien a 14 px en Espresso suave sobre crema. | Se mantiene. Solo hay que evitar el 300 y no bajar de 14 px. |
| **IBM Plex Mono** | Algo. Es fina y de ojo medio: a 13 px o menos, en Espresso suave sobre Crema honda, los trazos pierden fuerza y se ve lavada. | Se mantiene con dos condiciones: **mínimo 15 px** y **peso 400 o 500**. Si en las pruebas de la ficha de café se sigue viendo débil, se cambia por la sustituta. |

### Sustituta para IBM Plex Mono: Red Hat Mono

Si los datos de lote se leen mal en móvil, la sustituta es **[Red Hat Mono](https://fonts.google.com/specimen/Red+Hat+Mono)**:

- Mismo estilo: monoespaciada sobria y técnica, de aire «etiqueta», sin el tono de código de programación de otras monos.
- **Ojo más grande** que Plex Mono, así que a 15 px se lee como Plex a 16–17 px.
- Trazo algo más firme, que mantiene el contraste en tamaños pequeños sobre crema.
- Es variable (300–700) e incluye ñ, tildes, ¿ y ¡.
- Se usaría con los mismos pesos (400 y 500) y los mismos tamaños.

Para Bricolage Grotesque y Figtree no hace falta sustituta. Bricolage no se usa en pequeño, y Figtree ya es la opción legible.

## 6. Implementación

### Carga desde Google Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..700&family=Figtree:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Solo se cargan los pesos de este documento. `display=swap` muestra el texto con la fuente de reserva mientras carga la de la marca.

### Variables CSS

```css
:root {
  /* Familias */
  --fuente-titulos: "Bricolage Grotesque", Georgia, serif;
  --fuente-texto: "Figtree", system-ui, sans-serif;
  --fuente-mono: "IBM Plex Mono", ui-monospace, Menlo, monospace;

  /* Pesos */
  --peso-titulo-h3: 500;
  --peso-titulo: 600;
  --peso-cifra: 700;
  --peso-texto: 400;
  --peso-medio: 500;
  --peso-fuerte: 600;
  --peso-mono: 400;
  --peso-mono-fuerte: 500;

  /* Titulares fluidos: valor de móvil a 375 px de ancho, de escritorio a 1280 px */
  --texto-h1: clamp(2.5rem, 1.878rem + 2.652vw, 4rem);        /* 40 → 64 px */
  --texto-h2: clamp(1.875rem, 1.512rem + 1.547vw, 2.75rem);   /* 30 → 44 px */
  --texto-h3: clamp(1.375rem, 1.22rem + 0.663vw, 1.75rem);    /* 22 → 28 px */
  --texto-cifra: clamp(2.5rem, 2.086rem + 1.768vw, 3.5rem);   /* 40 → 56 px */

  /* Texto, botones y datos (móvil) */
  --texto-base: 1.0625rem;  /* 17 px */
  --texto-pequeno: 0.875rem;/* 14 px */
  --texto-boton: 1.125rem;  /* 18 px */
  --texto-dato: 0.9375rem;  /* 15 px */

  /* Alturas de línea */
  --linea-h1: 1.05;
  --linea-h2: 1.1;
  --linea-h3: 1.2;
  --linea-texto: 1.6;
  --linea-pequeno: 1.5;
  --linea-boton: 1.2;
}

/* Escritorio: texto, botones y datos suben un punto */
@media (min-width: 1024px) {
  :root {
    --texto-base: 1.125rem;    /* 18 px */
    --texto-pequeno: 0.9375rem;/* 15 px */
    --texto-boton: 1.125rem;   /* 18 px */
    --texto-dato: 1rem;        /* 16 px */
  }
}

body {
  font-family: var(--fuente-texto);
  font-weight: var(--peso-texto);
  font-size: var(--texto-base);
  line-height: var(--linea-texto);
}

h1, h2, h3 { font-family: var(--fuente-titulos); text-wrap: balance; }
h1 { font-size: var(--texto-h1); font-weight: var(--peso-titulo); line-height: var(--linea-h1); letter-spacing: -0.02em; }
h2 { font-size: var(--texto-h2); font-weight: var(--peso-titulo); line-height: var(--linea-h2); letter-spacing: -0.01em; }
h3 { font-size: var(--texto-h3); font-weight: var(--peso-titulo-h3); line-height: var(--linea-h3); }

p { max-width: 66ch; }
small, .texto-pequeno { font-size: var(--texto-pequeno); line-height: var(--linea-pequeno); }

.boton {
  font-family: var(--fuente-texto);
  font-size: var(--texto-boton);
  font-weight: var(--peso-fuerte);
  line-height: var(--linea-boton);
}

.cifra { font-family: var(--fuente-titulos); font-size: var(--texto-cifra); font-weight: var(--peso-cifra); line-height: 1; }
.dato  { font-family: var(--fuente-mono); font-size: var(--texto-dato); font-weight: var(--peso-mono); line-height: var(--linea-pequeno); }
```

## 7. Lo que no hacemos

- Bricolage Grotesque en textos de menos de 22 px, en botones o en párrafos.
- IBM Plex Mono en frases, titulares o botones.
- Pesos de 300 o menos en cualquier fuente.
- Texto en mayúsculas salvo en los antetítulos (y nunca en mayúsculas de oferta, como pide el tono).
- Cursivas falsas. Ninguna de las tres cargas incluye cursiva: si hace falta énfasis, se usa Figtree 500 o 600.
