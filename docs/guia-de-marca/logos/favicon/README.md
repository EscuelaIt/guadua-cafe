# Favicon de Guadua Café

Archivos listos para copiar a la **raíz** de la web (para que respondan en `/favicon.ico`, `/favicon.svg`, etc.).

| Archivo | Tamaño | Uso |
|---|---|---|
| `favicon.svg` | vectorial | Pestaña del navegador |
| `favicon.ico` | 16, 32 y 48 px | Navegadores sin soporte de SVG |
| `apple-touch-icon.png` | 180 × 180 | iPhone / iPad, pantalla de inicio |
| `icon-192.png` | 192 × 192 | Android, pantalla de inicio |
| `icon-512.png` | 512 × 512 | Android, pantalla de bienvenida |
| `icon-maskable-512.png` | 512 × 512 | Android, iconos adaptativos (dibujo al 80 %, zona segura) |
| `site.webmanifest` | — | Manifest con los iconos de Android |

## HTML para el `<head>`

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#F3EADA">
```

Si los archivos no van en la raíz, cambia las rutas aquí y también en `site.webmanifest`.

## Origen

- `favicon.svg` y `favicon.ico` salen de `../favicon.svg` (versión pequeña: varas de 2,6, sin cortes de caña).
- Los PNG salen de `../favicon-grande.svg` (varas de 2,2, con cortes de caña y nudo en la proporción del logotipo).
  - `apple-touch-icon.png` e `icon-maskable-512.png` usan fondo cuadrado completo, sin esquinas redondeadas.
- Si cambia alguno de los SVG de origen, hay que volver a generar estos archivos, porque son copias rasterizadas.
- La comparativa de versiones está en `../../favicon.html`.
