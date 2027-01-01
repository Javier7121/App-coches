# Ingresos pasivos: app de coches

Compara el precio publicado de coches usados en Alemania y España y calcula el beneficio neto por marca, modelo y año. Por defecto supone 4 coches al año, de hasta 2019, traídos conduciendo.

- `index.html`: la app (filtros y ranking por marca, gráfica 3D, cuentas por coche y analizador de anuncios).
- `ofertas.js`: anuncios reales de Alemania con enlace directo, medianas españolas y coches parecidos vistos en España.
- `datos.js`: los precios, con fuente y número de anuncios.
- `.claude/skills/actualizar-precios/SKILL.md`: instrucciones para que Claude Code actualice los datos.

Abre `index.html` en un navegador; no hay que instalar nada.

## Límites
- Las comparaciones por motor son de Coches1, una empresa importadora: tiene interés en que importar salga bien. No menciona el impuesto de matriculación y la app lo suma por defecto.
- Son precios de anuncio, no de venta final, y mezclan motores, kilómetros y acabados.
- No hay conexión en directo: AutoScout24 y mobile.de restringen la extracción automática. Una conexión en directo requiere un acceso autorizado por ellos.
- El impuesto de matriculación es una aproximación; en varios modelos parte de un precio de nuevo estimado y del porcentaje de Hacienda por años. Confirma fiscalidad y costes con una gestoría.

## Revisiones mensuales
La app publicada en Claude guarda cada revisión en su base de datos. La carpeta `semanas/` tiene una copia de cada una. Abierta fuera de Claude, la app usa solo `datos.js`.

## Ofertas
Cada oferta lleva la fecha en que se vio y puede haberse vendido. Las de Autohero son solo referencia de precio: sus condiciones de venta (agosto de 2025) excluyen a los comerciantes que compran para revender. La ficha de cada coche enlaza a búsquedas en mobile.de, Kleinanzeigen y AutoScout24.

## Mejores anuncios y nichos
La colección `ofertas` de la base de datos del artefacto tiene un documento por modelo con `{g, anuncios, nicho, referencias, fecha}`. Si hay documentos, la app usa esos; `ofertas.js` guarda la misma copia para cuando no hay conexión. El precio español se estima por kilómetros con anuncios del mismo motor (`nEs` = cuántos). Con menos de 4 la app avisa de "Pocos datos".

## Seguimiento, revisión y escenarios
- Cada coche se puede marcar como "Me interesa", "Vendido" o "Descartado", con último precio y nota. Se guarda en el móvil y en la colección `seguimiento` de la base de datos del artefacto, nunca en este repositorio.
- `revision.js` contiene la lista de revisión (general, fallos por modelo y papeles) y las ciudades.
- El viaje se calcula con distancias aproximadas (línea recta más un 25 %), en proporción al coste Hamburgo-Madrid, más el trayecto hasta el coche.
- Escenarios: mal (venta más barata y una avería), normal y bien. Se cambian en Ajustes.

## Tiempo de venta
`VENTA` en `revision.js` (y `venta` en los documentos de `ofertas` que lo lleven, que manda sobre el archivo) guarda la mediana de días que llevan anunciados en España los mismos modelos y cuántos se miraron. La app calcula un plazo orientativo; no son ventas cerradas.
