# Club Atlético Caza y Pesca — Propuesta de rediseño web

Sitio estático (HTML + CSS + JS, sin dependencias). Compatible con GitHub Pages, Netlify
o el hosting actual del club. Se abre con doble clic en `index.html`.

## Estructura

```
index.html        Página completa
css/styles.css    Estilos y responsive
js/data.js        CONTENIDO EDITABLE: datos del club, disciplinas, novedades
js/main.js        Funcionalidad (menú, fichas, galería, formulario)
img/favicon.svg   Ícono de pestaña
robots.txt / sitemap.xml
```

## Contenido

Todo el texto sale de cacyp.com.ar (inicio, historia, deportes y actividades, valores,
Colonia de Verano y Sorteo Navideño). Dirección, teléfono y año de fundación también.
No se inventaron horarios, cuotas, profesores ni categorías: donde no hay dato, el sitio
dice "consultar en secretaría".

Las imágenes del club (escudo, historia, espacios, Colonia de Verano y Sorteo) están en img/club.
Contacto tomado de la gráfica oficial de la Colonia: cacyp@cacyp.com.ar, 11 6695-2232,
lunes a viernes de 12 a 20 hs. La foto del encabezado es de referencia (Unsplash, uso libre).

## Para pasar de demo a sitio oficial

1. `index.html`: borrar el bloque "AVISO DE DEMO" (barra superior).
2. `index.html`: cambiar `<meta name="robots" content="noindex, nofollow">` por `index, follow`.
3. `js/data.js`: completar `whatsapp`, `instagram` y `facebook`. Los botones aparecen solos.
4. `js/main.js`: completar `FORM_ENDPOINT` (Formspree o similar) para recibir las consultas por email.

## Actualizar novedades o disciplinas

Editar `js/data.js`: cada noticia y cada disciplina es un bloque. Copiar uno, cambiar los textos y guardar.
Cada disciplina tiene su propio enlace: `index.html#disciplina/basquet`, `#disciplina/hockey`, etc.
