// Lista de revisión y ciudades. Los costes son orientativos, de las guías enlazadas en "fuentes".
window.REVISION = {
  general: [
    ["bastidor", "El número de bastidor del coche coincide con los papeles"],
    ["libro", "Libro de mantenimiento y facturas, con cambios de aceite seguidos"],
    ["duenos", "Número de dueños y motivo de la venta"],
    ["golpes", "Sin golpes: huecos de la carrocería iguales y mismo tono de pintura. Pregunta si es «unfallfrei» y que conste en el contrato"],
    ["tuv", "Informe de la última HU (la ITV alemana, «TÜV») y cuánto le queda"],
    ["frio", "Arranque con el motor frío: avisa antes de ir para que no lo calienten"],
    ["fallos", "Lectura de averías con un aparato OBD y ningún testigo encendido"],
    ["techo", "El techo abre y cierra entero dos veces, sin ruidos ni agua dentro"],
    ["prueba", "Prueba en ciudad y autopista: frenos, cambio, dirección y temperatura"],
    ["llaves", "Las dos llaves y neumáticos en buen estado"]
  ],
  modelos: {
    "SLK": [
      ["cadena", "Cadena de distribución: si traquetea al arrancar en frío, no lo compres sin presupuesto. Cambiarla cuesta unos 1.200-2.500 €"],
      ["imanes", "Variadores del árbol de levas: desenchufa el conector y mira que no haya aceite en el cable"],
      ["cristal", "Techo panorámico: sin grietas ni entrada de agua"]
    ],
    "Z4": [
      ["hidraulica", "Techo duro eléctrico: es su punto débil. Una reparación puede costar 3.000-3.500 €"],
      ["bomba", "Bomba de agua eléctrica: falla sin avisar. Pregunta si ya se cambió (unos 600-1.200 €)"],
      ["aceite", "Fugas de aceite en la tapa de balancines y el filtro"],
      ["agua", "Agua en los pilotos traseros o en el maletero"]
    ],
    "MX-5": [
      ["oxido", "Óxido en los pasos de rueda traseros, los bajos de las puertas y por debajo. Repararlo cuesta desde 600 € por lado"],
      ["desagues", "Desagües de la capota limpios: si se atascan, el agua oxida los bajos"],
      ["nivel", "Nivel de aceite correcto, sobre todo en el 2.0"],
      ["capota", "Capota sin roturas, o techo duro que cierra bien"]
    ],
    "S3": [
      ["bomba", "Empujador de la bomba de gasolina de alta presión: pide que lo miren, si se gasta daña el árbol de levas"],
      ["haldex", "Tracción quattro: cambio de aceite del Haldex hecho y que empuje el eje trasero"],
      ["repro", "¿Está reprogramado o modificado? Puede dar problemas en la ITV"],
      ["turbo", "Turbo y embrague sin ruidos ni patinazos"]
    ],
    "S4": [
      ["stronic", "S tronic: arranque suave, sin tirones, y cambios de aceite con factura"],
      ["agua", "Bomba de agua y termostato sin fugas"],
      ["aceite", "Consumo de aceite y repro: pregunta y busca facturas"],
      ["frenos", "Frenos y suspensión: son caros de cambiar"]
    ],
    "S5": [
      ["cadena", "Cadena de distribución del V8: sin ruido al arrancar en frío. Está detrás del motor y repararla es muy caro"],
      ["carbonilla", "Ralentí estable: los 4.2 FSI acumulan carbonilla"],
      ["embrague", "Embrague en los manuales, y cambio suave en los automáticos"],
      ["frenos", "Frenos y suspensión: son caros de cambiar"]
    ],
    "130i": [
      ["bomba", "Bomba de agua eléctrica: falla sin avisar. Pregunta si ya se cambió"],
      ["aceite", "Fugas de aceite en la tapa de balancines y el filtro"],
      ["vanos", "Ralentí estable y motor que sube bien de vueltas"],
      ["uso", "Señales de uso en circuito: neumáticos, frenos y suspensión"]
    ],
    "A3": [
      ["cadena", "En el 1.4 TFSI, cadena de distribución: sin ruido al arrancar en frío"],
      ["correa", "En el 2.0 TDI, correa de distribución y volante bimasa"],
      ["dsg", "En el S tronic, arranque suave y sin tirones"]
    ],
    "A1": [
      ["cadena", "En el 1.4 TFSI, cadena de distribución: sin ruido al arrancar en frío"],
      ["dpf", "En el 1.6 TDI, filtro de partículas y válvula EGR sin avisos"],
      ["dsg", "En el S tronic, arranque suave y sin tirones"]
    ],
    "Z3": [
      ["subchasis", "Suelo del maletero y anclaje del diferencial: busca grietas o soldaduras"],
      ["refrig", "Refrigeración: radiador, bomba de agua y termostato, sin fugas ni subidas de temperatura"],
      ["capota", "Capota y ventana trasera de plástico sin roturas"],
      ["oxido", "Óxido en aletas, pasos de rueda y bajos"]
    ],
    "Z4 E85": [
      ["capota", "Motor de la capota: se estropea si se atascan los desagües. Ábrela y ciérrala dos veces"],
      ["direccion", "Dirección sin puntos duros al girar despacio"],
      ["muelles", "Muelles traseros enteros"],
      ["aceite", "Fugas de aceite y ralentí estable"]
    ],
    "330Ci": [
      ["subchasis", "Anclajes del eje trasero: es el fallo grave del E46. Míralo en un elevador y busca grietas"],
      ["refrig", "Refrigeración: vaso de expansión, radiador y bomba de agua"],
      ["vanos", "Ralentí estable y fuerza a bajas vueltas. Si no, puede ser el VANOS"],
      ["oxido", "Óxido en aletas delanteras y pasos de rueda"],
      ["caja", "En el automático, cambios suaves en frío y en caliente"]
    ],
    "350Z": [
      ["uso", "Señales de uso en circuito o derrapes: neumáticos, embrague y piezas modificadas"],
      ["aceite", "Consumo de aceite, sobre todo en los de 300 CV"],
      ["embrague", "Embrague y bombín sin fallos"],
      ["elevalunas", "Elevalunas eléctricos"]
    ],
    "TT": [
      ["aceite", "Consumo de aceite: fallo conocido del 2.0 TFSI de esos años. Mira el nivel y pide facturas"],
      ["cadena", "Cadena de distribución: sin ruido al arrancar en frío"],
      ["dsg", "S tronic: salida suave y cambios de aceite hechos"],
      ["cuadro", "Cuadro digital sin píxeles apagados"]
    ],
    "Scirocco": [
      ["motor", "El 1.4 TSI de 160 CV puede romper pistones: pide medir la compresión"],
      ["cadena", "Cadena de distribución: sin ruido al arrancar en frío"],
      ["dsg", "En el DSG, cambios suaves y sin tirones"],
      ["agua", "Sin agua dentro por las puertas o el techo"]
    ],
    "SL": [
      ["abc", "Suspensión ABC: el coche no se hunde al aparcar. Repararla es muy caro"],
      ["sbc", "Frenos SBC: pregunta si se cambió la unidad"],
      ["techo", "Techo duro: sin fugas de aceite hidráulico"],
      ["electronica", "Batería y electrónica sin avisos"]
    ],
    "MR2": [
      ["aceite", "Consumo de aceite: los primeros podían dañar el motor por los catalizadores"],
      ["capota", "Capota sin roturas y con la luneta bien pegada"],
      ["oxido", "Óxido en los bajos y el subchasis trasero"]
    ]
  },
  papeles: [
    ["teil1", "Zulassungsbescheinigung Teil I (permiso de circulación), original"],
    ["teil2", "Zulassungsbescheinigung Teil II (título), original. Sin él, no pagues"],
    ["vendedor", "El vendedor es el titular o tiene autorización firmada"],
    ["contrato", "Contrato o factura firmados, con bastidor, kilómetros, precio y estado"],
    ["coc", "Certificado de conformidad (COC). Si falta, pídelo antes o cuenta con una ficha reducida (80-200 €)"],
    ["placas", "Matrícula de exportación (Ausfuhrkennzeichen) y su seguro, con la HU en vigor"],
    ["itv", "En España: ITV para obtener la ficha técnica española"],
    ["m576", "En España: impuesto de matriculación, modelo 576"],
    ["ivtm", "En España: impuesto de circulación del ayuntamiento"],
    ["dgt", "En España: matriculación en la DGT, seguro y placas"],
    ["gestor", "Pregunta a un gestor si la compra lleva ITP o IVA y si hay que traducir el contrato"]
  ],
  fuentes: [
    ["ADAC, compra de usados", "https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/gebrauchtwagenkauf/gebrauchtwagen-kaufen/"],
    ["ADAC, matrícula de exportación", "https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/import-export/ausfuhrkennzeichen-zollkennzeichen/"],
    ["Administración española, matricular un coche de la UE", "https://administracion.gob.es/pag_Home/Tu-espacio-europeo/derechos-obligaciones/ciudadanos/vehiculos/traslado/matriculacion.html"],
    ["Motor del SLK 200", "https://autoankauf-stern.com/motor-lexikon/mercedes-m271/"],
    ["Fallos del SLK", "https://guteautoschlechteauto.de/mercedes-benz/slk-r172"],
    ["Motor del Z4 23i", "https://autoankauf-stern.com/motor-lexikon/bmw-n52-n53/"],
    ["Techo del Z4", "https://www.gs-forum.eu/threads/bmw-z4-e89-roadster-erfahrungen.203173/page-2"],
    ["Fallos del MX-5", "https://www.carchecker.pro/de/reports/mazda_mx5_nc.html"]
  ]
};
window.CIUDADES = {"Hamburgo":[53.55,9.99],"Berlín":[52.52,13.40],"Bremen":[53.08,8.80],"Hannover":[52.37,9.73],"Kiel":[54.32,10.14],"Dortmund":[51.51,7.47],"Düsseldorf":[51.23,6.78],"Colonia":[50.94,6.96],"Fráncfort":[50.11,8.68],"Kassel":[51.31,9.49],"Leipzig":[51.34,12.37],"Dresde":[51.05,13.74],"Núremberg":[49.45,11.08],"Stuttgart":[48.78,9.18],"Friburgo":[48.00,7.85],"Múnich":[48.14,11.58]};
window.DESTINOS = {"Madrid":[40.42,-3.70],"Barcelona":[41.39,2.17],"Valencia":[39.47,-0.38],"Sevilla":[37.39,-5.98],"Málaga":[36.72,-4.42],"Bilbao":[43.26,-2.93],"Zaragoza":[41.65,-0.89],"A Coruña":[43.36,-8.41]};
// Tiempo de venta: d = mediana de días que llevan anunciados en España los coches del mismo modelo (AutoUncle, diciembre de 2026 y enero de 2027), n = cuántos.
// Son anuncios que siguen sin venderse, no ventas cerradas. Los de Coches.net suelen marcar unos 40 días como mucho, así que esos plazos son un mínimo.
window.VENTA = {"z3": {"d": 155, "n": 13}, "tt211": {"d": 44, "n": 5}, "tt160": {"d": 44, "n": 7}, "s5": {"d": 39, "n": 10}, "s4": {"d": 43, "n": 9}, "s3": {"d": 37, "n": 3}, "slk": {"d": 150, "n": 6}, "350z": {"d": 55, "n": 23}, "scirocco": {"d": 92, "n": 14}, "z4e85": {"d": 61, "n": 9}, "z4e85-25": {"d": 61, "n": 9}, "z4e85-30": {"d": 61, "n": 9}, "z4e89": {"d": 77, "n": 6}, "a3g": {"d": 38, "n": 25}, "a3d": {"d": 38, "n": 25}, "a1g": {"d": 40, "n": 25}, "a1d": {"d": 40, "n": 25}, "sl500": {"d": 99, "n": 25}, "130i": {"d": 94, "n": 3}, "mr2": {"d": 176, "n": 3}, "mr2-00": {"d": 176, "n": 3}, "mx5": {"d": 35, "n": 25}, "e46": {"d": 245, "n": 1}};
