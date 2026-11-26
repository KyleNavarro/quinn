# quinn

Clon de la plantilla **Quinn** de Squarespace (https://quinn-fluid-demo.squarespace.com/) en **HTML, CSS y JavaScript puro**, sin librerías ni build.

## Páginas

| Archivo | Página original |
|---|---|
| `index.html` | Inicio: "PORTFOLIO" en capas sobre la foto, Select Works, Client List |
| `selectworks.html` | Lista de proyectos |
| `info.html` | Biografía y Client List |
| `203issue.html`, `sqspmagazine.html`, `editorialstyling.html`, `streetstyle.html` | Páginas de cada proyecto |

## Cómo se logró la fidelidad

- **Cuadrícula idéntica a la de Squarespace ("fluid engine")**: 24 columnas + 2 de margen con 11px de separación (8 columnas en móvil). Las filas miden el 2.15% del ancho del contenedor (24px en móvil).
- **Cada bloque conserva su posición exacta** del original en escritorio y en móvil por separado: área de la cuadrícula, capa (`z-index`) y alineación vertical. Se guardan como variables CSS en el atributo `style` de cada bloque (`--d`, `--m`, `--zd`, `--zm`, `--vd`, `--vm`).
- **Escala tipográfica de Squarespace**: `(valor - 1) × 1.2vw + 1rem` en escritorio y `(valor - 1) × 1.2% de min(100vh, 900px) + 1rem` en móvil.
- **Animaciones de entrada** como las del original: los títulos suben un 30% mientras aparecen; los párrafos y las fotos se desvanecen.
- **Colores**: naranja `#ff340a` sobre grises `#f2f2f2` / `#e4e4e4`.

## Tipografías

| Uso | Original (Adobe Fonts) | En este clon |
|---|---|---|
| Títulos e itálicas | Minion Pro Condensed Display | **Instrument Serif** (Google Fonts) |
| Logo "PIA QUINN" | Aktiv Grotesk Extended | **Archivo** expandida (Google Fonts) |
| Texto | Helvetica Neue | Helvetica Neue (igual; en Windows usa Arial, como el original) |

Las fuentes de Adobe del original solo cargan en dominios de Squarespace, por eso se usan alternativas gratuitas.

## Imágenes

Las fotos se cargan **directamente desde el CDN de Squarespace** (no están en el repositorio). Son las fotos de stock del demo, con licencia de Squarespace: sirven para práctica o una prueba técnica, no para un portafolio real publicado. Para usar fotos propias, cambia las URLs de las etiquetas `<img>`.

## Estructura

```
css/styles.css   tokens, cuadrícula, tipografía, menú y animaciones
js/main.js       menú móvil y animaciones al hacer scroll
assets/          favicon
```

## Ver en local

Abre `index.html` en el navegador, o sirve la carpeta:

```
python -m http.server 8000
```
