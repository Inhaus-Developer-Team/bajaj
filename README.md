# Réplica estática de Bajaj Ecuador

Copia local del sitio público de Bajaj Ecuador, actualizada el 1 de diciembre de 2026. Incluye 69 páginas vigentes, 13 fichas de motos, el blog, cotizaciones, el directorio de servicios, el seguro y las políticas. Se mantienen seis rutas antiguas que redirigen a contenido vigente.

## Cómo verla

Desde la raíz del repositorio, ejecuta:

```sh
python3 -m http.server 8000
```

Abre <http://localhost:8000/>. Los estilos, fuentes, fotografías, nueve videos MP4 y scripts de presentación se sirven desde `assets/site/`. Los videos publicados solo en YouTube se abren allí en lugar de cargarse como incrustaciones.

La réplica no ejecuta analítica ni envía datos de cotización, boletín o seguros. Para completar esos trámites, utiliza el sitio oficial. Los enlaces a mapas y redes sociales también abren sus destinos oficiales.

## Verificación

```sh
node --test tests/*.test.js
```

Las pruebas comprueban rutas, recursos locales, el catálogo, el directorio y las restricciones de red y formularios.
