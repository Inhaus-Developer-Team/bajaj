# Diseño para Replicar la Página del Blog de Bajaj Ecuador

Este documento de diseño detalla la estructura y estilos necesarios para replicar la página de blog de Bajaj Ecuador (`https://www.bajajecuador.com/blog`) en el sitio local clonado.

## Resumen del Proyecto

El objetivo es lograr un diseño idéntico al sitio original de Bajaj Ecuador en la sección del blog, manteniendo consistencia técnica con la arquitectura actual del sitio clonado (uso de componentes web nativos `<site-header>` y `<site-footer>`).

## Componentes y Páginas

### 1. Página Principal del Blog (`blog/index.html`)

Contendrá:
- `<site-header></site-header>` en la parte superior.
- Elemento principal `<main>` con dos secciones:
  - **Sección de Artículo Destacado (`.section.blog`)**:
    - `.blog-a---wrapper`: contenedor flexible/grilla con disposición asimétrica.
    - `.blog-a---left`: columna izquierda para el título principal, categoría "Guías" con punto indicador, resumen del artículo y botón de acción azul ("Conocer más").
    - `.blog-a---right`: columna derecha con la imagen principal de fondo/elemento (`6980c21cccf05d269d9e19e3_Historia de BAJAJ_Wrangler.jpeg`) y su correspondiente etiqueta de categoría superior.
  - **Sección de Listado de Noticias (`.section.top-40px`)**:
    - `.category-header`: cabecera que contiene el título `Últimas noticias` y la botonera de categorías.
    - Lista de categorías como pestañas de filtro (`All`, `Noticias`, `Guías`, `Artículos`).
    - `.blog---content`: contenedor grid que agrupa las tarjetas de artículos.
    - `.blog---block`: tarjeta de artículo que contiene la imagen, etiqueta de categoría, título descriptivo y breve introducción.
- `<site-footer></site-footer>` en la parte inferior.

### 2. Páginas de Categorías (`blog-categories/.../index.html`)

Replicarán la estructura de la página principal del blog, con las siguientes modificaciones:
- El filtro de categoría correspondiente estará marcado como `.active`.
- La grilla `.blog---content` mostrará únicamente los artículos pertenecientes a dicha categoría.
- Para mantener la consistencia estética, la sección superior (destacado) se puede omitir o mantener fija, pero de acuerdo con el comportamiento original de Webflow, en las páginas de categorías se renderiza directamente el listado filtrado de artículos.

## Estrategia de Estilos (CSS)

Añadiremos reglas específicas en [styles.css](file:///Users/inhaus/.gemini/antigravity/worktrees/Bajaj/clone-bajaj-blog-site/styles.css) para no depender del stylesheet pesado de Webflow:

```css
/* Estilos específicos para la sección del Blog (Réplica de Webflow) */
.section.blog {
  padding-block: clamp(3rem, 6vw, 6rem);
}

.blog-a---wrapper {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(2rem, 5vw, 4rem);
  background: var(--white);
  border-radius: var(--radius);
  overflow: hidden;
  align-items: center;
}

.blog-a---left {
  padding: clamp(2rem, 5vw, 4rem);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
}

.blog-a---right {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 25rem;
}

.blog-picture {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Categoría etiqueta de tercer orden */
.label-third {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(11, 11, 12, 0.05);
  padding: 0.35rem 0.75rem;
  border-radius: 100px;
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 2;
}

/* Grilla inferior de noticias */
.category-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.category-collection-list {
  display: flex;
  gap: 0.5rem;
}

.category-item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  color: var(--ink);
  background: transparent;
  border: 1px solid var(--line);
  transition: all 0.2s ease;
}

.category-item:hover, .category-item.active {
  background: var(--blue);
  color: var(--white);
  border-color: var(--blue);
}

.blog---content {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
}

.blog---block {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: var(--ink);
  background: var(--white);
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--line);
  transition: all 0.3s ease;
}

.blog---image {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.blog---image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.blog---block:hover img {
  transform: scale(1.03);
}

.blog---block:hover {
  transform: translateY(-0.25rem);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  border-color: var(--blue);
}

.blog---text {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* Responsividad */
@media (max-width: 62rem) {
  .blog-a---wrapper {
    grid-template-columns: 1fr;
  }
  .blog-a---right {
    min-height: 20rem;
    order: -1;
  }
  .blog---content {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 48rem) {
  .blog---content {
    grid-template-columns: 1fr;
  }
  .category-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
```

## Verificación

- **Navegación**: Verificar que los enlaces a categorías redirijan correctamente y tengan los estados activos adecuados.
- **Responsividad**: Validar el rediseño adaptativo en resoluciones móviles, tablets y de escritorio.
- **Alineación Visual**: Comprobar que los espaciados, colores y transiciones coincidan con la estética moderna del sitio.
