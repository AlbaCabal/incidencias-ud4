# Gadget de accesibilidad (UD5 - DIW)

Gadget de accesibilidad para el formulario de incidencias de centro educativo (`https://albacabal.github.io/incidencias-ud4/`).

## Integración

1. Copia `gadget.css`, `gadget.js` y la fuente en `./fuentes/OpenDyslexic-Regular.woff2` dentro del proyecto.
2. Enlaza ambos archivos en el `<head>` del `index.html`:

```html
<link rel="stylesheet" href="./gadget.css">
<script src="./gadget.js" defer></script>
```

El propio `gadget.js` crea e inserta el botón flotante, el panel y la guía de lectura al cargarse la página. *Atkinson Hyperlegible* se carga automáticamente desde Google Fonts al seleccionarla.

## Opciones incluidas

- **Tamaño del texto:** `Normal` (`100%`), `A+` (`112.5%`), `A++` (`125%`) y `A+++` (`150%`) cambiando `font-size` en `html`.
- **Tipografía:** `Predeterminada`, `Atkinson` y `OpenDyslexic`.
- **Color y contraste:** `Normal`, `Alto contraste`, `Modo oscuro` y `Escala de grises` (con `filter` en `<main>`, nunca en `html` ni `body`, para no romper `position: fixed`).
- **Lectura y navegación:** `Interlineado amplio`, `Espaciado de letras` (WCAG 1.4.12), `Resaltar enlaces`, `Foco reforzado`, `Detener animaciones` y `Guía de lectura`.
- **General:** `Restablecer todo` y guardado automático en `localStorage` con `try/catch`.
