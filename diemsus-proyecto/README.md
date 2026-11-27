# DiemSUS — Tienda ficticia (Among Us themed)

Proyecto escolar ficticio. Sitio estático (HTML + CSS + JS puro, sin frameworks ni dependencias de instalación).

## Estructura

```
diemsus-proyecto/
├── index.html      → estructura de la página (header, hero, catálogo, carrito, wishlist, login)
├── styles.css       → todos los estilos (paleta, tipografías, animaciones, responsive)
├── script.js        → lógica: catálogo, carrito, lista de deseados, checkout, login, crewmates SVG
└── assets/
    └── logo.png      → logo de la marca
```

## Cómo abrirlo

1. Abrí la carpeta `diemsus-proyecto` en Visual Studio Code (`File > Open Folder...`).
2. Instalá la extensión **Live Server** (de Ritwick Dey) si no la tenés — te permite ver cambios en vivo.
3. Click derecho sobre `index.html` → **"Open with Live Server"**.
4. También podés simplemente abrir `index.html` directamente en el navegador con doble click, sin instalar nada.

## Notas técnicas

- Las tipografías (Space Grotesk, Inter, IBM Plex Mono) se cargan desde Google Fonts vía `<link>`, así que necesitás conexión a internet para verlas correctamente.
- El carrito y la lista de deseados se manejan en memoria con JavaScript (variables `cart` y `wishlist` en `script.js`) — no se guardan datos reales ni se conectan a un backend. Al recargar la página, se reinician.
- Los "crewmates" que aparecen en las cards, el hero y el pie de página son SVG generados dinámicamente por la función `crewSvg()` en `script.js` (no son imágenes).
- El formulario de login/registro y el checkout son visuales/demostrativos; no envían datos a ningún servidor (falta la parte de backend en PHP mencionada en la consigna original).

## Próximos pasos posibles

- Conectar el formulario de login/registro y el checkout a un backend real (PHP + base de datos).
- Reemplazar las imágenes de producto (actualmente ilustraciones SVG) por fotos reales si se consiguen assets con licencia adecuada.
- Guardar carrito/wishlist de forma persistente (por ejemplo, con `localStorage` si el proyecto se aloja fuera de un entorno con restricciones de almacenamiento en el navegador).
