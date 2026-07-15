# Página de Servicios de Bajaj Ecuador — Diseño

## Objetivo

Replicar por completo `https://www.bajajecuador.com/servicios` como una ruta estática local en `servicios/index.html`, manteniendo la apariencia, el contenido y las interacciones esenciales de la referencia.

El menú principal y el footer serán componentes compartidos con el resto del sitio. No se copiarán implementaciones independientes por página.

## Alcance

La página incluirá, en el mismo orden que la referencia:

1. Navegación principal compartida.
2. Hero de servicios con etiqueta, título, texto, horario y botón de cotización.
3. Bloques de acceso para puntos de venta, repuestos y servicio técnico.
4. Directorio nacional de establecimientos.
5. Bloque de respaldo de servicio Bajaj.
6. Contactos de administración, postventa y talento humano.
7. Preguntas frecuentes.
8. Footer compartido y acceso flotante a WhatsApp.

## Arquitectura

- `servicios/index.html` contendrá únicamente el contenido semántico específico de la página.
- `app.js` renderizará el menú y footer compartidos y controlará las interacciones comunes.
- `styles.css` contendrá el sistema visual compartido y los estilos específicos del directorio.
- Los recursos visuales se reutilizarán desde `Bajaj Ecuador_files/` cuando ya existan.
- No se añadirán frameworks, dependencias, compiladores, backend ni servicios externos para el filtrado.

Las rutas internas serán relativas para funcionar tanto con un servidor local como en GitHub Pages dentro de un subdirectorio.

## Directorio y filtrado

Cada establecimiento se representará como contenido HTML con datos estructurados mediante atributos `data-*` para provincia, ciudad y servicios disponibles.

El filtrado usará JavaScript nativo y permitirá:

- Buscar por nombre, provincia o ciudad.
- Seleccionar una o varias provincias.
- Filtrar por Taller, Venta y Repuestos.
- Combinar texto, provincias y servicios.
- Limpiar todos los filtros.
- Mostrar el número de resultados visibles.
- Informar cuando no existan coincidencias.

La coincidencia de texto ignorará mayúsculas y acentos. Al cargar la página se mostrarán todos los establecimientos. Sin JavaScript, el directorio permanecerá legible y completo, aunque no será filtrable.

Las tarjetas mostrarán servicios, nombre, provincia, ciudad, teléfono y enlace al mapa cuando exista. Los enlaces externos se abrirán de forma segura.

## Comportamiento compartido

El menú conservará las mismas rutas, estados de escritorio y navegación móvil en todas las páginas. El footer mantendrá dirección, enlaces del sitio, modelos, contacto, redes, legales y copyright desde una única implementación.

Las preguntas frecuentes usarán elementos nativos `<details>` y `<summary>`. Los formularios o enlaces de contacto no almacenarán ni transmitirán datos nuevos fuera de los destinos explícitos de correo, WhatsApp y mapas existentes.

## Diseño responsive y accesibilidad

- Escritorio: filtros laterales y tarjetas en una cuadrícula de tres columnas.
- Tablet: cuadrícula reducida y controles adaptados al ancho disponible.
- Móvil: filtros apilados y tarjetas en una columna.
- Controles con etiquetas visibles, foco de teclado y estados seleccionados claros.
- Jerarquía de encabezados, landmarks y enlaces descriptivos.
- Animaciones no esenciales desactivadas con `prefers-reduced-motion`.

## Manejo de fallos

- Una búsqueda sin coincidencias mostrará un mensaje explícito y no dejará una sección vacía sin explicación.
- Un establecimiento sin mapa conservará sus datos y omitirá el enlace inválido.
- Las imágenes mantendrán texto alternativo y espacio de diseño si no cargan.
- El contenido principal y el directorio seguirán visibles si falla JavaScript.

## Verificación

La comprobación mínima cubrirá:

- Rutas y recursos locales sin enlaces rotos.
- Carga de la página mediante `python3 -m http.server`.
- Apariencia en escritorio y móvil frente a la referencia.
- Búsqueda, filtros combinados, limpieza y contador de resultados.
- Navegación móvil, FAQ y enlaces externos.
- Consola del navegador sin errores relevantes.

## Fuera de alcance

- CMS o panel administrativo.
- Backend, base de datos o actualización automática desde Webflow.
- Envío de formularios, analítica o rastreadores.
- Funciones no presentes en la página de referencia.
