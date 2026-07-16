# Corrección visual y funcional de Servicios

## Objetivo

Alinear `servicios/index.html` con la página pública de Bajaj Ecuador y las referencias entregadas, corregir el filtrado visible y completar las secciones posteriores al directorio, sin modificar los componentes compartidos del sitio.

## Alcance

- Trabajar únicamente en `feat/static-replica`.
- Mantener intactos `app.js`, `<site-header>` y `<site-footer>`.
- Corregir el hero y los tres tipos de servicio.
- Corregir el filtro y compactar las tarjetas del directorio.
- Incorporar las siete tarjetas de Cadenas Aliadas que faltan.
- Replicar el banner de video, Contacto y FAQ.
- Conservar una adaptación responsive equivalente a las referencias.

## Diseño

### Parte superior

El hero será una composición centrada sobre fondo blanco: etiqueta, título en dos líneas, descripción, horario y botón. Se eliminará la composición dividida con imagen lateral. Un gráfico lineal sutil en el fondo reproducirá la profundidad visual de la referencia.

Debajo aparecerán tres tarjetas visuales de igual ancho para Puntos de venta, Repuestos y Servicio técnico. Cada tarjeta tendrá imagen, título y descripción, siguiendo el orden y la proporción del sitio original.

### Directorio

El panel de filtros conservará su estructura y la franja de filtros activos seguirá ocupando todo el ancho de resultados. La lógica existente ya asigna correctamente el atributo `hidden`; el fallo visible ocurre porque `.location-card { display: flex; }` anula la presentación nativa del atributo. Una regla específica para `.location-card[hidden]` restablecerá `display: none` sin duplicar estado en JavaScript.

En escritorio, las tiendas y talleres permanecerán en tres columnas. Cada tarjeta tendrá altura determinada por su contenido, padding reducido y tipografía interior más legible: etiquetas arriba, nombre y botón Mapa en la misma fila, provincia y ciudad debajo, y teléfono a continuación sin espacio vertical artificial.

Las Cadenas Aliadas y los Distribuidores Autorizados usarán tarjetas más estrechas, en cinco columnas en escritorio. La etiqueta de categoría aparecerá en blanco sobre el fondo azul, fuera del bloque gris. Los distribuidores mostrarán nombre y ubicaciones; las cadenas mostrarán el distintivo Venta, su logo centrado y la provincia. Los bloques podrán crecer según su contenido, sin recortes.

Se agregarán las siete Cadenas Aliadas presentes en la fuente pública: Almacenes España, Jaher, Cresa, La Ganga, Marcimex, Unicomer y UnnoParts. Sus logos se guardarán como recursos locales y sus atributos de búsqueda serán Azuay o Bolívar según corresponda. Así se conservarán las 155 tarjetas actuales y el inventario completo pasará a 162.

En tablet se reducirá el número de columnas según el ancho disponible; en móvil todos los tipos usarán una columna.

### Banner de video

Después del directorio aparecerá un video dentro de un contenedor blanco con margen exterior, esquinas redondeadas y una capa oscura. El recurso indicado por el usuario se cargará directamente desde su URL remota, sin guardar una copia local, y usará `autoplay`, `muted`, `loop` y `playsinline`, reutilizando la clase compartida que respeta `prefers-reduced-motion`. El texto “Servicio BAJAJ”, el título y el botón Cotizar estarán centrados sobre el video. Si el video no carga, el fondo oscuro mantendrá el contraste y la sección seguirá siendo legible.

### Contacto

La sección tendrá fondo azul, el gráfico lineal existente como decoración sutil y encabezado blanco centrado. Debajo habrá tres tarjetas azul oscuro de igual ancho para Administración, Soporte postventa y Talento Humano. Cada tarjeta conservará sus datos y enlaces actuales, con icono, título, descripción y botón blanco.

### FAQ

La sección volverá a fondo blanco y se organizará en dos columnas: introducción y botón Cotizar a la izquierda, cinco acordeones grises redondeados a la derecha. Se conservará el elemento nativo `<details>` para apertura con teclado y sin JavaScript adicional. El indicador `+` rotará cuando la respuesta esté abierta.

## Datos y comportamiento

`services.js` seguirá siendo la única lógica del directorio. No cambian los atributos actuales `data-search`, `data-provinces` ni `data-services`; las siete cadenas nuevas usarán el mismo contrato. Buscar, seleccionar filtros y limpiar filtros mostrará u ocultará las 162 tarjetas y actualizará el contador y el resumen activo.

## Accesibilidad y fallos

- Mantener etiquetas, textos alternativos, navegación por teclado y estados `hidden`.
- Evitar alturas fijas que oculten teléfonos o listas extensas.
- Usar recursos locales para que la página no dependa de la web pública en tiempo de ejecución.
- Respetar `prefers-reduced-motion` pausando la reproducción automática mediante la regla compartida existente para videos.

## Verificación

- Agregar una regresión que exija `display: none` para tarjetas con `hidden` y conservar las pruebas unitarias de filtros.
- Confirmar las 162 ubicaciones, las siete cadenas y las rutas de recursos locales.
- Comparar visualmente hero, tipos de servicio, los tres diseños de tarjeta, video, Contacto y FAQ a 1280 px o más.
- Verificar la distribución responsive a 390 px sin modificar el menú móvil compartido.
- Confirmar que no existan errores de consola y que el servidor local responda correctamente.
