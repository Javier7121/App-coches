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
