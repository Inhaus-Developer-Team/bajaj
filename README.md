# Réplica estática de Bajaj Ecuador

Copia local del sitio público de Bajaj Ecuador, actualizada el 1 de diciembre de 2026. Incluye 70 páginas de contenido, 13 fichas de motos, el blog, cotizaciones, el directorio de servicios, el seguro y las políticas. Se mantienen seis rutas antiguas que redirigen a contenido vigente.

## Cómo verla

Desde la raíz del repositorio, ejecuta:

```sh
python3 -m http.server 8000
```

Abre <http://localhost:8000/>. Los estilos, fuentes, fotografías, nueve videos MP4 y scripts de presentación se sirven desde `assets/site/`. El botón «Ver video» abre el reproductor de YouTube dentro de la página, sin redirigir al visitante.

El boletín, el seguro, las cotizaciones por modelo y las solicitudes de fichas técnicas usan los formularios incrustados de Curbe. Las 14 rutas de cotización por modelo se mantienen como enlaces directos, sin agregarlas al menú.

La página **Cotización general** (`/cotizar/`) sigue sin enviar datos: hace falta configurar y verificar el destino autorizado de Webflow antes de publicar. La réplica no ejecuta analítica ni recibe directamente los datos que se ingresan en Curbe.

## Verificación

```sh
node --test tests/*.test.js
```

Las pruebas comprueban rutas, recursos locales, el catálogo, el directorio y las restricciones de red y formularios.
