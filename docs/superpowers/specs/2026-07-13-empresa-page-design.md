# Réplica de la página Empresa

## Objetivo

Reemplazar la composición genérica de `empresa/index.html` por una réplica estática de `https://www.bajajecuador.com/empresa`, manteniendo el encabezado, el menú de modelos y el pie existentes. La página seguirá funcionando en GitHub Pages mediante rutas relativas y recursos guardados en `Bajaj Ecuador_files/`.

## Alcance

La página incluirá, en este orden:

1. Hero blanco de dos columnas con el título “Representante oficial de Bajaj en Ecuador”, texto, CTA, indicador `+1k` y fotografía.
2. Bloque “Valores que guían nuestro camino” con cuatro tarjetas azules alrededor del contenido central.
3. Historia en dos columnas: introducción fija a la izquierda y línea de tiempo `1945`, `2011` y `Actualidad` a la derecha.
4. Sección azul “Funciones potentes diseñadas para tu crecimiento” con seis tarjetas.
5. Bloque “Compromiso con el cliente” con composición gráfica a la izquierda, mensaje y CTA a la derecha.
6. Tres tarjetas de artículos recientes y cierre visual con la fotografía “Pines Ecuador”.

No se modificarán otras páginas ni se añadirán dependencias.

## Recursos

Se descargarán una sola vez y se referenciarán localmente:

- `69553600a597ae56e058ba20_HIS-QUITO.jpg`
- `698b88cf8d22b130079f9cc1_wepper-Pines Ecuador (1).webp`

Las demás imágenes se reutilizarán desde `Bajaj Ecuador_files/`. No se dejarán enlaces de imagen dependientes del CDN.

## Estructura y estilos

La implementación usará HTML semántico en `empresa/index.html` y reglas específicas con prefijo `.company-` en `styles.css`. No se crearán componentes, archivos JavaScript ni abstracciones nuevas.

En escritorio se conservarán el contenedor de 1200 px, los espacios amplios, las esquinas redondeadas y la paleta blanca, gris y azul del sitio real. En tablet y móvil las columnas pasarán a una sola columna, las tarjetas mantendrán el orden de lectura y los textos conservarán un ancho legible.

## Animación de Valores

La animación prioritaria se reproducirá con CSS nativo:

- El bloque tendrá tres columnas: dos tarjetas a la izquierda, contenido central y dos tarjetas a la derecha.
- Cada tarjeta medirá aproximadamente 400 px de alto y las parejas se separarán por 8 px.
- El contenido central usará `position: sticky` y permanecerá centrado verticalmente mientras las tarjetas laterales avanzan con el scroll.
- Las esquinas exteriores usarán radios de aproximadamente 200 px; las interiores, 12 px.
- No se usarán cálculos de scroll ni JavaScript: el comportamiento original se obtiene mediante el flujo normal y `sticky`.
- Por debajo del breakpoint de escritorio el contenido dejará de ser fijo y se mostrará en orden lineal.
- Con `prefers-reduced-motion: reduce` no habrá transformaciones ni transiciones decorativas.

Las demás secciones usarán la animación `reveal` ya instalada para entradas suaves, sin introducir otro sistema de movimiento.

## Interacción y accesibilidad

- Los CTA conservarán destinos locales (`servicios/`, `cotizar/` y `blog/`).
- Las imágenes tendrán texto alternativo descriptivo.
- Los encabezados mantendrán jerarquía lógica.
- El contenido seguirá siendo visible sin JavaScript; las animaciones serán decorativas.

## Manejo de fallos

Si una imagen no puede descargarse, se mantendrá el layout con una imagen local equivalente sin enlazar directamente al CDN. Las rutas se escribirán relativas a `empresa/index.html` para evitar fallos en GitHub Pages.

## Verificación

Por instrucción del usuario no se crearán ni ejecutarán pruebas automatizadas. La revisión será visual en escritorio y móvil, comparando la composición, el scroll del bloque de valores, el menú compartido y la carga de los recursos locales.
