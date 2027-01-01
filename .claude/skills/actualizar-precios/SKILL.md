---
name: actualizar-precios
description: Actualiza los precios de Alemania y España en datos.js. Usar cuando se pida actualizar la app de coches, añadir una marca o un modelo.
---
1. Abre las fuentes de cada modelo en `datos.js`. Lee solo los resúmenes publicados (precio típico por año); no descargues anuncios en masa ni sortees bloqueos.
2. Actualiza `de`, `nDe`, `es`, `nEs`, las fechas de `fuentes`, `porMotor` y `actualizado`. En las filas con `p:1`, `de` es el precio ya puesto en España, sin impuesto de matriculación.
3. Incluye todas las filas comparables, también las que dan pérdidas. Si falta el dato de un país, omite la fila y dilo.
4. `co` es el tramo estimado del impuesto de matriculación (0, 4.75, 9.75 o 14.75).
5. Abre la app y comprueba que carga sin errores.
6. Resume qué ha cambiado y qué combinaciones pasan a dar beneficio o dejan de darlo.

## Ofertas (`ofertas.js`)
- Guarda solo anuncios leídos en páginas públicas, con enlace directo, precio, año, km, cambio y CO2. Unas decenas como máximo; nada de descargas masivas. No uses copias antiguas: quita los anuncios vendidos y pon la fecha en `visto`.
- No inventes el precio español. Si el motor no es comparable con la media (GTI, RS, S), escribe el motivo en `nc` y la app pedirá el precio.
- Mantén el aviso de que Autohero excluye a revendedores profesionales.

## Lista de revisión (`revision.js`) y seguimiento
- Añade `lugar` y `ll` (coordenadas aproximadas) a cada anuncio nuevo de `mejores`, para calcular la distancia y el viaje.
- No cambies los `id` de los anuncios ni las claves de la lista de revisión: el seguimiento del usuario depende de ellos.
- El seguimiento está en la colección `seguimiento` de la base de datos. No la borres ni la copies al repositorio.
- Publica también `revision.js`.

## Ofertas en la base de datos
- Colección `ofertas`: un documento por modelo (`g01`…), con `{g, anuncios, nicho, referencias, fecha}`. Cámbialos con `db_write` o `db_write_files` y copia lo mismo en `ofertas.js`.
- Compara siempre el mismo motor. Pon en `nEs` cuántos anuncios españoles has usado y en `nota` cualquier duda.
- Actualiza también `venta: {d, n}` de cada documento: mediana de "días en venta" en AutoUncle España del mismo modelo y cuántos anuncios has mirado. Copia lo mismo en `VENTA` de `revision.js`.

## Revisión mensual (modo ahorro)
- Máximo 20 consultas web: los 8 documentos de `ofertas` con `fecha` más antigua, una página de Alemania y una de España por modelo (AutoUncle). No consultes AutoScout24 ni mobile.de.
- Calcula `es` con `precio_es.py`, igual que los datos iniciales. No hace falta actualizar la app: lee la base de datos sola.
