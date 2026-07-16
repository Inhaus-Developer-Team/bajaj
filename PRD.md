# Product Requirement Document (PRD) - Réplica Bajaj Ecuador

## 1. Introducción

Este documento define los requerimientos de producto para el desarrollo de la réplica estática del sitio web de Bajaj Ecuador. El objetivo principal es emular la experiencia del sitio original optimizando la velocidad de carga, accesibilidad y fidelidad del diseño.

## 2. Requerimientos de Funcionalidad

### 2.1. Páginas y Navegación

- **Inicio (Home)**: Banner principal con video autoreproducido en bucle, carrusel de modelos más vendidos y sección FAQ interactiva.
- **Catálogo de Modelos (`/modelos/`)**: Detalle visual e información técnica de cada modelo, incluyendo precios actualizados.
- **Comparador**: Grid dinámico que permite contrastar las especificaciones de las motocicletas Bajaj frente a sus competidores en el mercado.
- **Flujo de Cotización (`/cotizar/`)**: Formulario integrado que recopila datos de usuario y modelo seleccionado, con validaciones en cliente para evitar datos nulos.
- **Servicios (`/servicios/`)**: Buscador y filtro interactivo de talleres y puntos de venta clasificados por provincia y tipo de servicio (venta, taller, repuestos).
- **Seguro Antirrobo (`/seguro-antirrobo/`)**: Landing informativa de alianzas de seguros (Acosaustro, Seguros Unidos) con formulario de solicitud directa.
- **Blog (`/blog/`)**: Listado de entradas recientes y páginas individuales para cada artículo estructurados en HTML semántico.

## 3. Requerimientos No Funcionales

### 3.1. Rendimiento y SEO

- Servido 100% estático (HTML, CSS y JS vainilla) para minimizar el tiempo hasta el primer byte (TTFB) y mejorar el LCP (Largest Contentful Paint).
- Metatags de SEO configurados individualmente en cada página.
- Optimización de imágenes utilizando formatos modernos como `.webp`.

### 3.2. Estilo y Estructura

- Uso exclusivo de CSS moderno sin dependencias externas pesadas.
- Scripts modulares e independientes (`app.js`, `services.js`).
- Exclusión de carpetas de desarrollo (`docs/`, `.superpowers/`, `.worktrees/`) del repositorio de producción mediante `.gitignore`.
