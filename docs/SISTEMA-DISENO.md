# Sistema de diseño · rediseño integral premium

Concepto creativo: **«Una Federación. Ocho islas. Una voz que conecta»**. Rama `redesign/web-premium-integral`.

## Principios

- **Rojo UGT #E4002B como acento estratégico**: llamadas a la acción, filetes, el trazo de la «voz», el indicador de sección activa y la barra de progreso. Ningún bloque grande lleva fondo rojo (antes lo llevaba el cierre). Para texto pequeño sobre claro se usa #B3001F y sobre oscuro #FF6B85, para cumplir contraste AA.
- **Blanco #FFFFFF** para respirar, **gris oscuro #1E2126** para leer y para los bloques de alto contraste, **#15171B** para portada, IA y cierre, y grises neutros (#F4F4F5, #E1E3E6, #545A63) para superficies y textos secundarios.
- Colores secundarios solo para estados y categorías: ámbar = demostración, verde = ya existe, azul = propuesta, turquesa = Sindi y Cato. No son colores corporativos.
- Logotipos oficiales sin tocar, según `assets/brand/README.md`: FeSMC Canarias a color solo sobre blanco (cabecera, identidad); sobre oscuro, el negativo de UGT.

## Tipografía

Roboto variable autoalojada (400–900). Escala fluida con `clamp()`:

| Token | Uso | Rango |
| --- | --- | --- |
| `--fs-display` | Titular de portada | 40,8 → 96 px |
| `--fs-h2` | Titular de sección | 32 → 57,6 px |
| `--fs-h3` | Subtítulos | 19,2 → 25,6 px |
| `--fs-lead` | Entradillas | 17 → 20,8 px |
| `--fs-body` | Texto (16 px en móvil) | 17 px |
| `--fs-small` / `--fs-xs` | Texto secundario | 15 / 13 px |
| `--fs-label` | Etiquetas en mayúsculas, 0,14em de tracking | 12 px (mínimo de la web) |

Titulares en peso 900 con tracking negativo; etiquetas en 800 con mayúsculas espaciadas.

## Retícula y ritmo

- Contenedor de 1200 px con márgenes fluidos (`--gutter`: 16–32 px) y espaciado de sección fluido (`--sp-section`: 72–136 px).
- Cabecera de sección asimétrica 3/9 columnas: número grande en gris (decorativo, `aria-hidden`), etiqueta, titular y entradilla. En tableta y móvil pasa a una sola columna.
- Alternancia de fondos blanco / gris claro / oscuro para diferenciar secciones dentro del mismo sistema.
- Separadores finos y listas editoriales en lugar de tarjetas repetidas; las tarjetas se reservan para maquetas, vídeos y logotipos.

## Componentes

- **Cabecera** blanca y fija, con FeSMC Canarias a color, siete enlaces principales (escritorio ≥ 1181 px), indicador de sección activa subrayado en rojo y barra de progreso de lectura de 2 px.
- **Menú / índice**: un único panel a pantalla completa para móvil y escritorio, con las 13 secciones agrupadas (Proyecto, Estrategia, Contenidos, Marca y futuro). Accesible: `aria-expanded`, `aria-controls`, `role="dialog"` + `aria-modal`, foco atrapado, Esc para cerrar y foco devuelto al botón.
- **Motivo de las ocho islas**: ocho puntos iguales unidos por una línea ondulada roja (la voz). Es **abstracto y no geográfico**: no indica posición ni tamaño de las islas; los nombres se listan por orden alfabético. Se usa en portada y cierre.
- **Timeline** de metodología (seis fases): botones con `aria-expanded`, una fase abierta cada vez, progreso rojo hasta la fase elegida, flechas/Inicio/Fin para moverse. Horizontal en escritorio y vertical en móvil.
- **Ecuación IA**: IA como herramienta + criterio sindical + revisión humana = comunicación responsable.
- **Fichas de episodio** de Sindi y Cato y bloques de campaña con vídeo, cartel ampliable (`<dialog>`) y datos (contexto, objetivo, material, autorizaciones).
- **Reproductor de audio** de PR #2, conservado: mismo HTML y comportamiento, con nuevos estilos.
- Botón «volver arriba», enlace para saltar al contenido y foco visible en todos los controles.

## Movimiento

Trazo de la onda y pulso suave de los puntos en portada, aparición progresiva de bloques, ecualizador y halo del botón mientras suena la música, microinteracciones en botones y maquetas. Todo se desactiva con `prefers-reduced-motion: reduce`. Sin librerías ni efectos pesados.

## Arquitectura

- `index.html`: contenido y marcado semántico, sin CSS ni JS en línea.
- `assets/css/site.css`: todo el estilo (tokens en `:root`).
- `assets/js/site.js`: menú, sección activa, progreso, timeline, cartel, portadas de vídeo diferidas, aparición progresiva, reproductor de audio y «un solo medio a la vez». Carga con `defer`; sin JavaScript la web se lee completa (las fases de la metodología y el reproductor nativo se muestran igualmente).
- Sin dependencias, sin compilación, rutas relativas compatibles con GitHub Pages.
