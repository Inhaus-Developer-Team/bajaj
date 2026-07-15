# Corrección visual de Servicios

## Objetivo

Alinear la parte superior y el directorio de `servicios/index.html` con la página pública de Bajaj Ecuador y con la referencia compacta entregada, sin modificar los componentes compartidos del sitio.

## Alcance

- Trabajar únicamente en `feat/static-replica`.
- Mantener intactos `app.js`, `<site-header>` y `<site-footer>`.
- Corregir el hero y los tres tipos de servicio.
- Compactar las tarjetas del directorio sin cambiar sus datos ni el filtrado.
- Conservar la adaptación responsive existente.

## Diseño

### Parte superior

El hero será una composición centrada sobre fondo blanco: etiqueta, título en dos líneas, descripción, horario y botón. Se eliminará la composición dividida con imagen lateral. Un gráfico lineal sutil en el fondo reproducirá la profundidad visual de la referencia.

Debajo aparecerán tres tarjetas visuales de igual ancho para Puntos de venta, Repuestos y Servicio técnico. Cada tarjeta tendrá imagen, título y descripción, siguiendo el orden y la proporción del sitio original.

### Directorio

El panel de filtros y su comportamiento se conservarán. La franja de filtros activos seguirá ocupando todo el ancho de resultados.

En escritorio, las ubicaciones permanecerán en tres columnas. Cada tarjeta tendrá altura compacta, padding reducido y contenido agrupado: etiquetas arriba, nombre y botón Mapa en la misma fila, provincia y ciudad debajo, y teléfono a continuación sin espacio vertical artificial. El fondo azul y los espacios entre tarjetas serán estrechos como en la referencia.

En tablet se usarán dos columnas cuando exista ancho suficiente; en móvil se usará una columna. Los distribuidores con varias ciudades podrán crecer en altura según su contenido, sin recortes.

## Datos y comportamiento

`services.js` seguirá siendo la única lógica del directorio. No cambian los atributos `data-search`, `data-provinces` ni `data-services`. Buscar, seleccionar filtros y limpiar filtros continuará mostrando y ocultando las mismas 155 tarjetas.

## Accesibilidad y fallos

- Mantener etiquetas, textos alternativos, navegación por teclado y estados `hidden`.
- Evitar alturas fijas que oculten teléfonos o listas extensas.
- Usar recursos locales para que la página no dependa de la web pública en tiempo de ejecución.

## Verificación

- Ejecutar la prueba unitaria de filtros y los chequeos de sintaxis existentes.
- Confirmar las 155 ubicaciones y las rutas de recursos locales.
- Comparar visualmente hero, tipos de servicio y primeras tarjetas a 1280 px o más.
- Verificar la distribución responsive a 390 px y la apertura del menú móvil compartido.
- Confirmar que no existan errores de consola y que el servidor local responda correctamente.
