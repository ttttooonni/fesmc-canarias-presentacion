# UGT FeSMC Canarias — Presentación pública

Versión 4.0 (rediseño integral premium, concepto «Una Federación. Ocho islas. Una voz que conecta»; fusionado en `main` con el PR #5, commit 0273c27) de la web estática de presentación de la propuesta de comunicación digital: identidad UGT, comunicación multiformato, inteligencia artificial aplicada con revisión humana, la serie divulgativa «Sindi y Cato», campañas, recursos audiovisuales e identidad sonora.

El sistema de diseño del rediseño (paleta, tipografía, retícula, componentes y movimiento) está en [`docs/SISTEMA-DISENO.md`](docs/SISTEMA-DISENO.md) y la auditoría previa al rediseño en [`docs/AUDITORIA-REDISENO.md`](docs/AUDITORIA-REDISENO.md).

La auditoría posterior a la fusión del rediseño (despliegue, menú, responsive, medios, permisos pendientes, Lighthouse y accesibilidad) está en [`docs/AUDITORIA-POSTFUSION.md`](docs/AUDITORIA-POSTFUSION.md).

La auditoría del material recibido en diciembre de 2026 (inventario, procedencia, duplicados, clasificación y permisos pendientes) está en [`docs/AUDITORIA-MATERIALES.md`](docs/AUDITORIA-MATERIALES.md).

## Qué presenta

Navegación principal (nueve enlaces en escritorio): **Inicio** (`#inicio`), **El reto** (`#reto`), **Estrategia** (`#propuesta`; se marca en 02–05), **Sindi y Cato** (`#sindi`), **Campañas** (`#campanas`), **Audiovisual** (`#audiovisual`), **Identidad sonora** (`#himno`), **Formación** (`#participacion`) y **Hoja de ruta** (`#pasos`). En tableta y móvil solo se muestra el botón **Menú · índice de secciones**, que abre un índice a pantalla completa con 13 entradas (00–12) en cuatro grupos: Inicio y diagnóstico, Estrategia y método, Contenidos y campañas, e Identidad y ejecución.

Orden de la página (`index.html`, anclas entre paréntesis):

1. **Portada** (`#inicio`): titular «Una Federación. Ocho islas. Una voz que conecta», llamadas «Conocer la propuesta» y «Descubrir Sindi y Cato» y el motivo abstracto de las ocho islas (ocho puntos unidos por una línea; no es un mapa).
2. **Identidad sonora «Mil Voces, Un Corazón»** (`#himno`): recurso musical del proyecto con reproductor HTML5 (ver más abajo).
3. **01 · El reto** (`#reto`): cinco retos y el contraste entre la situación cotidiana y la oportunidad.
4. **02 · La propuesta** (`#propuesta`): siete líneas de trabajo, el entorno modular y el panel de ejemplo con datos ficticios (`#demo`).
5. **03 · Metodología** (`#metodo`): seis fases (Escuchar, Planificar, Crear, Validar, Difundir, Medir) en una línea de tiempo interactiva.
6. **04 · Una información. Múltiples formas de comunicar** (`#multiformato`): una pieza de origen, diez formatos y ocho maquetas, todas marcadas «Demostración · contenido de ejemplo, no es una publicación oficial».
7. **05 · Inteligencia artificial aplicada** (`#ia`): ecuación «IA como herramienta + criterio sindical + revisión humana = comunicación responsable», aplicaciones posibles, garantías y herramientas existentes frente a propuestas.
8. **06 · Sindi y Cato** (`#sindi`): ilustración original, los dos personajes, la galería de vídeos de la serie (`#sindi-video`: `#sindi-presentacion` y `#sindi-divulgacion`) y seis posibilidades de uso como propuesta.
9. **07 · Campañas** (`#campanas`): un bloque por campaña (por ahora, Hotel Servatur Altamar en `#campanas-centros`) con contexto, objetivo, material, autorizaciones, cartel y vídeo (la lista del equipo se quitó en el PR #6; el cartel sigue mostrando los nombres).
10. **08 · Recursos audiovisuales** (`#audiovisual`): vídeo institucional (`#comunicacion-institucional`) y mediateca de todas las piezas.
11. **09 · Identidad visual** (`#identidad`): logotipos oficiales, colores y tipografía.
12. **10 · Siguientes pasos y Formación y participación** (`#pasos`, `#participacion`) y cierre oscuro «Ocho islas. Una Federación. Una voz».

Contenidos:

- El reto de coordinación y organización de contenidos.
- La propuesta de trabajo: campañas, calendario editorial, biblioteca, revisión y evaluación.
- Una maqueta visual de panel con datos expresamente ficticios.
- Cómo una misma información se convierte en diez formatos, con maquetas de demostración.
- Posibilidades reales de la inteligencia artificial, siempre con revisión humana, y qué herramientas existen ya frente a lo que es propuesta.
- Un flujo de trabajo desde la propuesta hasta la publicación.
- La línea audiovisual divulgativa «Sindi y Cato».
- Una sección de campaña del Hotel Servatur Altamar con los nombres reproducidos del cartel facilitado.
- Galería audiovisual de Servatur Altamar (cartel ampliable y vídeo vertical bajo demanda).
- Dos vídeos de Sindi y Cato, un vídeo institucional de UGT Gran Canaria y una mediateca con todas las piezas.
- Una propuesta de identidad sonora («Mil Voces, Un Corazón»), que no es un himno oficial aprobado.
- Una propuesta de fases para validar e implantar el proyecto gradualmente.

## Identidad visual y reglas de marca

- Rojo UGT **#E4002B** (Pantone 185 C, C0 M95 Y80 K0, manual de marca UGT p. 6) como color principal, blanco de contraste y gris oscuro para textos. El rojo se reserva para llamadas a la acción, acentos y el bloque de cierre, para no saturar.
- Grises y colores secundarios (azul = propuesta, verde = ya existe, ámbar = demostración, violeta, turquesa = Sindi y Cato) son **elecciones de diseño, no códigos corporativos**.
- Tipografía Roboto (alternativa de Panton según el manual, p. 19), alojada en `assets/fonts/`.
- Solo logotipos oficiales, sin redibujar, recolorear ni deformar. UGT FeSMC Canarias no tiene versión en negativo: sobre rojo u oscuro se usa el negativo de UGT o de FeSMC federal.
- Iconos propios en SVG en línea, de un solo estilo (trazo de 1,8 px), sin librerías.
- Detalle de cada archivo, su origen y sus fondos permitidos: [`assets/brand/README.md`](assets/brand/README.md).

## Archivos

| Ruta | Contenido |
| --- | --- |
| `index.html` | Contenido y marcado semántico de toda la web, sin CSS ni JavaScript en línea. |
| `assets/css/site.css` | Todo el estilo del rediseño (tokens en `:root`). |
| `assets/js/site.js` | JavaScript propio: menú / índice accesible, sección activa, barra de progreso, línea de tiempo de la metodología, cartel ampliado, reproductor de audio, un solo medio sonando a la vez, portadas de vídeo diferidas, aparición suave y aviso si un vídeo no carga. |
| `assets/images/og-portada.jpg` | Imagen para compartir en redes (Open Graph / Twitter), 1200 × 630 px, generada a partir de la nueva portada. |
| `docs/SISTEMA-DISENO.md`, `docs/AUDITORIA-REDISENO.md` | Sistema de diseño y auditoría previa al rediseño. |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` | Iconos a partir del símbolo oficial de UGT. `favicon.svg` incrusta el PNG oficial (no hay vector original). |
| `site.webmanifest` | Manifiesto con rutas relativas e iconos de `assets/brand/`. |
| `assets/brand/` | Logotipos oficiales e iconos, con su README. |
| `assets/fonts/roboto-var-latin.woff2` | Roboto variable, recortada a caracteres latinos. |
| `assets/images/sindi-y-cato.webp` | Ilustración original de Sindi y Cato (de la app del equipo), sin modificar. |
| `assets/posters/cartel-servatur-altamar.webp`, `assets/videos/campanas/servatur-altamar-aerea.mp4`, `assets/thumbnails/servatur-altamar-aerea-thumb.jpg`, `docs/servatur-altamar-nota-publicacion.md` | Material de la campaña Servatur Altamar. |
| `assets/videos/sindi-y-cato/sindi-y-cato-divulgacion.mp4`, `assets/thumbnails/sindi-y-cato-divulgacion-thumb.jpg` | Sindi y Cato · Una conversación sobre derechos (1:00) y su portada. |
| `assets/videos/sindi-y-cato/sindi-y-cato-presentacion-ugt-canarias.mp4`, `assets/thumbnails/sindi-y-cato-presentacion-ugt-canarias-thumb.webp` | Sindi y Cato · Compañeras y compañeros de UGT Canarias (1:07) y su portada. |
| `assets/videos/institucional/ugt-gran-canaria-oficina-maspalomas.mp4`, `assets/thumbnails/ugt-gran-canaria-oficina-maspalomas-thumb.webp` | UGT Gran Canaria · Tu sindicato, cerca de ti (0:15) y su portada. |
| `assets/audio/mil-voces-un-corazon.mp3` | Recurso musical «Mil Voces, Un Corazón». |
| `docs/AUDITORIA-MATERIALES.md` | Auditoría del material recibido. |

Estructura de `assets/`: `brand/` (logotipos, sin duplicar en otra carpeta), `css/`, `js/`, `fonts/`, `images/`, `posters/` (carteles), `thumbnails/` (portadas de vídeo), `videos/institucional/`, `videos/sindi-y-cato/`, `videos/campanas/` y `audio/`. Los nombres describen el contenido; el identificador original de cada archivo está en la auditoría. Ningún archivo supera los 15 MB.

## Publicación con GitHub Pages

1. Abre el repositorio y entra en **Settings → Pages**.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/(root)`.
4. Pulsa **Save** y espera a que GitHub complete el despliegue.

URL prevista: https://ttttooonni.github.io/fesmc-canarias-presentacion/

La URL solo debe considerarse publicada cuando GitHub Pages confirme el despliegue y se pueda abrir correctamente.

## Material multimedia (campaña Servatur Altamar)

Archivos alojados en `assets/posters/`, `assets/videos/campanas/` y `assets/thumbnails/`, y enlazados desde la sección `#campanas` de `index.html` (bloque «Campañas sindicales de centros de trabajo»):

| Archivo | Descripción |
| --- | --- |
| `assets/posters/cartel-servatur-altamar.webp` | Cartel de campaña, WebP 480 × 853 px. Se muestra con carga diferida y se amplía al pulsarlo (`<dialog>`, se cierra con Esc). |
| `assets/videos/campanas/servatur-altamar-aerea.mp4` | Plano aéreo vertical del hotel y su entorno: H.264 High, yuv420p, 720 × 1280 px, 27 s, sin audio, 3,1 MB, con `moov` al principio (carga rápida). |
| `assets/thumbnails/servatur-altamar-aerea-thumb.jpg` | Miniatura (poster) del vídeo, 480 × 853 px. |
| `docs/servatur-altamar-nota-publicacion.md` | Nota de publicación que acompañaba al material. |

El vídeo usa `preload="metadata"`, controles nativos y no se reproduce automáticamente; el navegador puede descargar solo los metadatos iniciales (duración y tamaño).

No se mezclan campañas ni organizaciones: solo se añadirá otra campaña cuando su material esté verificado y se identifique claramente como de UGT FeSMC Canarias. El material de elecciones sindicales y de movilizaciones recibido no se publica (ver la auditoría).

Pendiente antes de difundir: confirmar la autorización de uso del cartel, los logotipos y la imagen de las personas que aparecen, y que el vídeo corresponde al centro de trabajo y puede difundirse públicamente.

### Vídeos de «Sindi y Cato» (`#sindi-video`)

Archivos alojados en `assets/videos/sindi-y-cato/` y `assets/thumbnails/`, enlazados desde el bloque `#sindi-video` de la sección `#sindi` (línea B), separada de las campañas:

| Archivo | Descripción |
| --- | --- |
| `assets/videos/sindi-y-cato/sindi-y-cato-divulgacion.mp4` | Pieza vertical de la serie: H.264 High, yuv420p, 540 × 950 px (≈ 9:16), 24 fps, audio AAC-LC estéreo 44,1 kHz, 60,05 s (se muestra como 1:00), 5,97 MB, con `moov` al principio (carga rápida). Sin recodificar. |
| `assets/thumbnails/sindi-y-cato-divulgacion-thumb.jpg` | Miniatura (poster) del vídeo, JPG 540 × 950 px, 83 KB. |
| `assets/videos/sindi-y-cato/sindi-y-cato-presentacion-ugt-canarias.mp4` | Primera parte (0:00–1:07) del original 83644.mp4, cuya segunda parte es la misma pieza de divulgación. H.264 High, yuv420p, 614 × 1080 px, 24 fps, AAC-LC 128 kb/s, 67 s, 13,3 MB, `+faststart`. Recodificado desde HEVC (87 MB, 2:05) con CRF 26; imagen sin retocar y fundido de audio de 0,6 s al final. |
| `assets/thumbnails/sindi-y-cato-presentacion-ugt-canarias-thumb.webp` | Portada WebP 480 × 854 px, 64 KB. |

El reproductor usa `preload="metadata"`, controles nativos, `playsinline` y la miniatura como portada; no se reproduce automáticamente y el vídeo completo solo se descarga al pulsar «play». Debajo hay un enlace para descargar el MP4. El encuadre usa `aspect-ratio:540/950` con `object-fit:contain`.

Tema de «Una conversación sobre derechos», según lo que se ve y se oye en la pieza: una conversación entre Sindi y Cato sobre trabajadoras que, tras muchos años, se encuentran con que «ya no cuentan con ellas»; una trabajadora de supermercado acude a la oficina de UGT FeSMC Canarias de Maspalomas porque la han despedido; y un cierre que presenta «Un caso real en Canarias» con una referencia a una sentencia del TSJ de Canarias. Las referencias jurídicas, los rótulos, el audio y los derechos de imagen y sonido están **pendientes de revisión**; la web no recoge ninguna conclusión jurídica de la pieza.

«Compañeras y compañeros de UGT Canarias»: Sindi y Cato recorren un supermercado, una cocina, una asamblea y la calle para explicar que quieren acercar UGT a la gente, contar cómo se organiza y quién representa a las personas trabajadoras; cierra con «UGT Canarias, cerca de ti, cada día». No contiene cifras ni referencias jurídicas.

Las dos piezas están elaboradas con IA (etiqueta en los archivos originales) y la web lo indica.

### Vídeo institucional (`#comunicacion-institucional`)

| Archivo | Descripción |
| --- | --- |
| `assets/videos/institucional/ugt-gran-canaria-oficina-maspalomas.mp4` | Original 83633.mp4. Presentación de la oficina de UGT Gran Canaria en el Edificio Hábitat (sur de Maspalomas) y de sus servicios. H.264 High, 606 × 1080 px, 24 fps, AAC-LC 128 kb/s, 15 s, 2,2 MB, `+faststart`; recodificado desde HEVC (5,99 MB), que no se reproduce en Firefox ni en muchos Chrome/Android. |
| `assets/thumbnails/ugt-gran-canaria-oficina-maspalomas-thumb.webp` | Portada WebP 480 × 856 px, 54 KB. |

La presentadora está generada con IA (etiqueta de TikTok en el original) y la web lo dice expresamente.

Todos los vídeos usan `preload="metadata"`, controles nativos, `playsinline` y no se reproducen solos (el audio de la identidad sonora sigue con `preload="none"`). Si un vídeo no se puede cargar, un script lo sustituye por un mensaje visible (`role="alert"`) con un enlace para descargar el MP4; funciona en los cuatro reproductores (los dos de Sindi y Cato, Servatur Altamar y el institucional). Las portadas se asignan con JavaScript cuando el vídeo se acerca a la pantalla (`data-poster`), para no competir con la carga inicial; sin JavaScript el vídeo funciona igual, pero sin portada.

## Alcance, privacidad y rigor

- Es una presentación pública, no el espacio interno de trabajo.
- Los datos del panel son ejemplos ficticios, no métricas reales.
- Las maquetas de la sección multiformato son demostraciones con contenido de ejemplo, no publicaciones oficiales. El tema (descansos y permisos) se trata en términos generales, sin cifras ni referencias jurídicas concretas.
- La IA no sustituye el criterio sindical, la revisión jurídica ni la decisión humana. Todo contenido generado con IA se revisa a mano; no se introducen datos personales ni documentación interna en herramientas de IA.
- Las posibilidades de Sindi y Cato son propuestas, no episodios publicados.
- No incluye acceso ni autenticación a la herramienta interna.
- No publicar datos personales, borradores, documentación interna ni credenciales.
- Confirmar autorización de logotipos, fotografías y materiales de terceros antes de utilizarlos.
- La sección Servatur Altamar reproduce el cartel aportado; comprobar autorización de imagen y vigencia de la candidatura antes de difundirlo.
- La web aloja cuatro vídeos (Servatur Altamar, dos de Sindi y Cato y uno institucional). Tres vídeos recibidos no se publican (ver la auditoría). El contenido generado con IA se identifica como tal.
- Revisar y validar los textos institucionales antes de presentarla como comunicación oficial.
- Los contenidos laborales y sindicales deben contrastarse con fuentes fiables antes de su difusión.

## Tecnología y edición

- HTML y CSS estáticos, con la tipografía y todos los recursos alojados en el propio repositorio (sin peticiones a terceros).
- Diseño responsive para móvil, tableta y escritorio.
- Sin dependencias externas, compilación ni backend. El JavaScript propio (`assets/js/site.js`, sin librerías) gestiona el menú accesible, la línea de tiempo, el reproductor de audio, el cartel ampliado, la aparición suave de bloques y el aviso si un vídeo no carga; sin JavaScript la web se ve completa. Las animaciones se desactivan con «reducir movimiento».
- Para editar, modifica `index.html` y realiza un commit en `main`.

## Identidad sonora: «Mil Voces, Un Corazón» (`#himno`)

Recurso musical del proyecto y **propuesta de identidad sonora** para UGT FeSMC Canarias. **No es un himno oficial aprobado** y la web lo dice así. Bloque situado justo debajo de la portada y de la cinta de lemas, antes de «El punto de partida». No es una página musical aparte: forma parte de la presentación institucional y mantiene su estética (rojo UGT #E4002B, gris oscuro, blanco, Roboto alojada e iconos SVG en línea).

| Archivo | Descripción |
| --- | --- |
| `assets/audio/mil-voces-un-corazon.mp3` | Canción, copia **idéntica byte a byte** al archivo original («Mil Voces, Un Corazón.mp3»): MP3 de 4:09 (248,8 s), 184 kbps, 48 kHz estéreo, 5,5 MB (5.737.597 bytes), SHA-256 `21166dca…598bb3`. No se ha recodificado ni se le han quitado etiquetas. |

Contenido del bloque: título, subtítulo y texto indicados por el equipo, cuatro ideas clave (Una Federación · Ocho islas · Mil voces · Un mismo compromiso), la línea «Derechos laborales, igualdad, participación y comunidad», el reproductor y la letra desplegable (tomada de las etiquetas del propio MP3).

Reproductor (HTML5 `<audio>` único, sin dependencias ni servicios externos):

- `preload="none"`: el MP3 (5,5 MB) no se descarga hasta que la persona pulsa «play». Nunca hay reproducción automática.
- Botón de reproducir/pausar (`aria-pressed`), barra de progreso con teclado (`aria-valuetext` «1:23 de 4:09»), tiempo transcurrido y duración (muestra 4:09 antes de cargar los metadatos), volumen y silenciar. En iOS, donde el volumen no se puede cambiar por JavaScript, se oculta el deslizador y queda el botón de silenciar.
- Ecualizador animado solo mientras suena y con «reducir movimiento» desactivado; enfoque visible; objetivos táctiles de 44 px o más.
- Sin JavaScript se muestra un `<audio controls>` nativo y un enlace de descarga dentro de `<noscript>`.
- Un solo medio a la vez: un script escucha el evento `play` en `document` (fase de captura) y, cuando empieza cualquier vídeo o audio, pausa todos los demás. Si un vídeo pausa la música, el reproductor lo avisa en pantalla. Funciona también con vídeos que se añadan en el futuro.

### Derechos y condiciones de Suno (pendiente de comprobar)

Las etiquetas del MP3 indican «made with suno». Antes de presentar la canción como música institucional hay que comprobar con qué plan de Suno se generó, porque las condiciones difieren (Términos de Servicio de Suno, revisión del 10 de agosto de 2026, vigentes desde el 3 de septiembre de 2026, <https://suno.com/terms>; ayuda: <https://help.suno.com/en/articles/2746945> y <https://help.suno.com/en/articles/2410177>):

- **Plan gratuito (Basic/Free):** las canciones solo pueden usarse con fines personales y no comerciales; según la ayuda de Suno, la propietaria de esas canciones es Suno. Contratar un plan después **no** da una licencia retroactiva.
- **Planes Pro o Premier:** Suno cede a la persona suscriptora sus derechos sobre el resultado y concede derechos de uso comercial, siempre que se haya obtenido una descarga permitida dentro del cupo del plan. No hace falta atribuir a Suno (aunque lo agradecen). Suno no garantiza que el resultado tenga derechos de autor.
- Los términos no definen el uso «institucional» o sindical: si una web pública de una organización cuenta como uso comercial debe decidirlo quien revise los derechos. También conviene guardar la prueba del plan y de la fecha de creación, y no alterar las marcas o metadatos que Suno añade al archivo (los términos lo prohíben cuando sirve para ocultar su procedencia).
- Es responsabilidad de la persona usuaria no vulnerar derechos de terceros con la letra o el audio.

Este resumen no es asesoramiento jurídico.

### Metadatos incluidos en el MP3

El archivo se publica sin modificar y **sus etiquetas internas son públicas** para quien lo descargue: título, el nombre de usuario de la cuenta de Suno que lo generó (`dissonantconvolution7469`), un comentario «made with suno» con la fecha de creación y el identificador de la canción en Suno, la letra completa y la carátula incrustada. Si no se quiere exponer el nombre de la cuenta, habría que generar una copia limpia (con otro nombre de archivo, conservando el original); no se ha hecho para respetar la instrucción de no modificar el archivo.

## Comprobaciones

Última ronda (rama `redesign/web-premium-integral` después de fusionar `main` bd0d3e9, Chrome sin interfaz, servidor local bajo `/fesmc-canarias-presentacion/`, a 360, 390, 768, 1024 y 1366 px):

- `html-validate`: 0 errores.
- axe-core (WCAG 2.0/2.1/2.2 A y AA) a 390 y 1366 px: 0 infracciones.
- Lighthouse móvil: rendimiento 97, accesibilidad 100, buenas prácticas 100, SEO 100 (FCP 1,7 s, LCP 2,4 s, TBT 70 ms, CLS 0, 251 KiB). Escritorio: 100 / 100 / 100 / 100.
- Sin desbordamiento horizontal, sin errores de consola, sin recursos locales que fallen, sin identificadores duplicados y sin anclas internas rotas en ningún ancho.
- Los cuatro vídeos avanzan al reproducirse (`readyState` 4) y el MP3 también. Un solo medio a la vez: un vídeo pausa la música (y lo avisa en pantalla) y la música o un vídeo pausan los demás.
- Los cuatro vídeos usan `preload="metadata"`: al cargar la página solo se piden unos cientos de bytes de cada uno.
- Aviso de error probado bloqueando los MP4: los cuatro reproductores (los dos de Sindi y Cato, Servatur Altamar y el institucional) muestran el mensaje «No se ha podido cargar el vídeo.» (`role="alert"`) con el enlace «Descargar el vídeo (MP4)».
- Menú / índice: se abre con `aria-expanded="true"`, el foco queda dentro (0 escapes en 35 tabulaciones), Esc lo cierra y devuelve el foco al botón; al elegir una sección, el menú se cierra y el foco va a esa sección.
- Línea de tiempo de la metodología: una sola fase abierta cada vez y navegación con flechas. El cartel se amplía y se cierra con Esc, con el foco de vuelta en el botón.
- No probado: Safari/iOS y Firefox reales. La publicación en GitHub Pages solo se puede comprobar después de fusionar en `main`.

## Pendiente

- Versión en negativo de UGT FeSMC Canarias y originales vectoriales de los logotipos (ver `assets/brand/README.md`).
- Confirmar la autorización de uso de los logotipos en esta presentación pública.
- Comprobar el plan de Suno con el que se generó la canción y si su uso en esta web es admisible (ver «Derechos y condiciones de Suno»); decidir si se publica el MP3 con sus metadatos (cuenta de Suno, identificador, letra) o una copia limpia.
- Revisar la letra de la canción. No presentarla como himno oficial mientras no haya una aprobación.
- Revisar y validar los textos de ejemplo antes de usar cualquier maqueta como pieza real.
- Revisar el material audiovisual recibido de Sindi y Cato antes de publicarlo: contenido jurídico (referencia a una sentencia del TSJ de Canarias), rótulos, audio y derechos/autorizaciones de imagen y sonido.
- Confirmar que se pueden publicar piezas con personas generadas con IA (presentadora de UGT Gran Canaria) y que la dirección y los servicios de la oficina están vigentes.
- Confirmar que las piezas firmadas por UGT Gran Canaria / UGT Canarias pueden mostrarse en esta presentación de FeSMC.
- Vídeos no publicados (79403, 83947, 85949): ver motivos y lo que falta en `docs/AUDITORIA-MATERIALES.md`.
- Actualizar `Plan_Comunicacion_Digital_UGT_FeSMC_Canarias_2027_Ampliado_SindiCato.pptx` y exportarlo a PDF (no se ha recibido el archivo).
- Oferta formativa real para «Formación y participación», cuando la Federación la confirme.
