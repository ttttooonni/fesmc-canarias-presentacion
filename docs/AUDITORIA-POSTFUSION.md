# Informe de auditoría posterior a la fusión · UGT FeSMC Canarias · Comunicación digital 2027

- **Repositorio:** https://github.com/ttttooonni/fesmc-canarias-presentacion
- **Web pública:** https://ttttooonni.github.io/fesmc-canarias-presentacion/
- **Versión auditada:** `main` = 0273c27 (fusión del PR #5, «Rediseño integral premium»)
- **Fecha:** 9 de diciembre de 2026, 09:05–09:40 (hora de Canarias)
- **Copia de seguridad:** etiqueta `backup-antes-auditoria-postfusion-2026-12-09` → 0273c27 (subida a GitHub antes de cualquier cambio)
- **Herramientas:** `gh` (API de Pages y Actions), `curl`, Chrome sin interfaz con Puppeteer (escritorio 1366 px, tableta 768 px y emulación de Pixel 7), axe-core 4.x, html-validate 9, Lighthouse 12, ffprobe.
- **Evidencias:** `/workspace/auditoria-postfusion/evidencias/` (capturas, JSON de Lighthouse y de pruebas, cabeceras HTTP).

No se ha fusionado nada ni se ha publicado ningún cambio. Las correcciones están en PR abiertos para revisión.

---

## 1. Estado del despliegue público

| Comprobación | Resultado | Evidencia |
|---|---|---|
| Configuración de Pages | Rama `main`, carpeta raíz, HTTPS forzado, estado `built` | `despliegue/pages.json` |
| Último despliegue | Commit **0273c27**, estado **built**, iniciado 09:01:20 y terminado 09:02:20 (hora de Canarias); flujo «pages build and deployment» **success** | `despliegue/pages-build-latest.json` |
| `main` en GitHub | 0273c27988584cf8fc2032a9e17d537f76d1aa46 | `git rev-parse origin/main` |
| HTML público frente a `main` | **Idéntico byte a byte** (SHA-256 2b2f59ad…), pedido con `?cb=` y `Cache-Control: no-cache`; también sin parámetro | `despliegue/index.html.headers` |
| CSS, JS y manifiesto públicos | **Idénticos** a `main` (site.css 9e9b4c2c…, site.js f81a08ef…, site.webmanifest f2a1d504…) | — |
| Caché | `last-modified: 09:01:57`, `x-cache: MISS`, `cache-control: max-age=600`: no se sirve una versión antigua | — |
| Recursos referenciados (29: CSS, JS, fuente, 4 vídeos, MP3, portadas, logotipos, iconos, manifiesto, imagen OG y enlaces externos) | **Todos 200/206**; el tamaño servido coincide con el del repositorio en todos los archivos | tabla en el registro de la auditoría |
| Errores en la web pública (consola, JavaScript, 4xx/5xx, recursos bloqueados) | **Ninguno** en 360, 390, 768, 1024 y 1366 px, ni en Pixel 7 o tableta | `qc-live.json`, `media-menu-live.json` |

Archivos sin referenciar en la web: los originales de marca en PNG y `fesmc-federal-positivo` (documentados en `assets/brand/README.md` como archivos para descargar o «disponible, no se usa todavía»). No es un error.

**Conclusión:** el despliegue no ha fallado. La web pública sirve exactamente el commit fusionado.

## 2. Menú

### Orden y correspondencia

Índice desplegable (4 grupos, 13 entradas): Inicio y diagnóstico (00 Inicio, 01 El reto) · Estrategia y método (02 La estrategia, 03 Metodología, 04 Comunicación multiformato, 05 Inteligencia artificial) · Contenidos y campañas (06 Sindi y Cato, 07 Campañas sindicales, 08 Audiovisual y recursos) · Identidad y ejecución (09 Identidad visual, 10 Identidad sonora, 11 Formación y participación, 12 Hoja de ruta y siguientes pasos).

Barra de escritorio (9 enlaces, visible en escritorio; en 768 px y en móvil solo aparece el botón «Menú»): Inicio, El reto, Estrategia, Sindi y Cato, Campañas, Audiovisual, Identidad sonora, Formación, Hoja de ruta.

Las 13 entradas del índice llevan a su sección correcta (titular comprobado) y la dejan bajo la cabecera fija (88 px desde arriba con una cabecera de 73 px) en escritorio, tableta y Pixel 7. «11 Formación» queda más abajo porque está al final de la página y no puede subir más; es normal.

### Funcionamiento

| Prueba | Escritorio 1366 | Tableta 768 | Pixel 7 |
|---|---|---|---|
| Abre con el botón, `aria-expanded=true`, bloquea el fondo | Sí | Sí | Sí |
| El foco entra en el menú (en la sección activa) | Sí | Sí | Sí |
| Foco atrapado (35 tabulaciones adelante y atrás sin salir) | Sí | Sí | Sí |
| Cierra con Esc y devuelve el foco al botón | Sí | Sí | Sí |
| Cierra con «Cerrar» y devuelve el foco al botón | Sí | Sí | Sí |
| Al pulsar un enlace se cierra y lleva a la sección | Sí | Sí | Sí |
| Desplazamiento horizontal con el menú abierto | 0 px | 0 px | 0 px |
| Altura de los enlaces del índice | 63 px | 58 px | 55 px |
| Botón Menú / Cerrar | 48×44 / 98×44 | 93×44 / 98×44 | 93×44 / 98×44 |
| Enlaces de la barra de escritorio | 44 px de alto, 14 px de letra | — | — |
| En móvil el índice no cabe entero (1118/915 px) y se desplaza dentro del panel | — | — | Sí, correcto |

Teclado: la primera tabulación es «Saltar al contenido»; todos los elementos enfocados muestran un contorno de 3 px.

### Problemas encontrados en el menú

1. **Dos apartados marcados a la vez en la barra (corregido en PR #7).** En «La estrategia» aparecen subrayados «El reto» y «Estrategia»; en Metodología, Multiformato e IA queda marcado «El reto»; en Formación aparecen «Formación» y «Hoja de ruta». Captura: `menu/live-nav-estrategia.png` (antes) y `menu/fix-nav-estrategia.png` (después).
2. **Orden de «Identidad sonora» (decisión editorial, sin cambiar).** En el índice es la entrada 10 (grupo «Identidad y ejecución») y en la barra la 7.ª, pero en la página es la **segunda sección**, justo debajo de la portada. El README dice que se colocó ahí a propósito. Al bajar desde la portada, la barra salta a «Identidad sonora» antes de «El reto». Hay que decidir si se mueve detrás de «Identidad visual» o si se deja donde está y se reordena el índice.
3. «Identidad visual» no tiene enlace en la barra de escritorio, así que en esa sección no se marca nada en la barra (el índice sí la marca). Es aceptable para no añadir apartados.

## 3. Responsive

Web pública, cinco anchos (capturas por sección en `evidencias/capturas/live-*`):

| Ancho | `scrollWidth` | Desbordamiento horizontal | Recursos que faltan | id duplicados | Anclas rotas | Errores de consola | Letra < 12 px |
|---|---|---|---|---|---|---|---|
| 360 | 360 | 0 | 0 | 0 | 0 | 0 | 0 |
| 390 | 390 | 0 | 0 | 0 | 0 | 0 | 0 |
| 768 | 768 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1024 | 1024 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1366 | 1366 | 0 | 0 | 0 | 0 | 0 | 0 |

Los otros elementos interactivos también funcionan en 390, 768 y 1366 px: la línea de tiempo de Metodología (clic y flechas), el diálogo del cartel (abre, se cierra con Esc y devuelve el foco) y el botón «volver arriba».

## 4. Vídeos y reproductor musical

Las pruebas se han hecho en la **web pública** con Chrome sin interfaz, en escritorio (1366×900), tableta Android emulada (768×1024) y **Pixel 7 emulado** (412×915, DPR 2,625, táctil, agente de usuario Android).

| Pieza | Archivo | ffprobe | Reproductor | Avance en 3 s (escr. / tab. / Pixel 7) | Portada | Formato y encaje |
|---|---|---|---|---|---|---|
| UGT Gran Canaria · Tu sindicato, cerca de ti | institucional/ugt-gran-canaria-oficina-maspalomas.mp4 | 15,05 s · H.264 606×1080 + AAC | 15,05 s | 2,90 / 2,91 / 2,91 s | 200 (WebP) | Vertical, `object-fit: contain`, 268×476 / 322×572 / 328×583 |
| Sindi y Cato · Compañeras y compañeros de UGT Canarias | sindi-y-cato/sindi-y-cato-presentacion-ugt-canarias.mp4 | 67,00 s · 614×1080 + AAC | 67,00 s | 2,46 / 1,90 / 1,76 s | 200 (WebP) | Vertical, 300×533 / 300×533 / 264×469 |
| Sindi y Cato · Una conversación sobre derechos | sindi-y-cato/sindi-y-cato-divulgacion.mp4 | 60,05 s · 540×950 + AAC | 60,05 s | 2,92 / 2,93 / 2,93 s | 200 (JPG) | Vertical, 300×533 / 300×533 / 264×469 |
| Servatur Altamar · Vista aérea | campanas/servatur-altamar-aerea.mp4 | 26,96 s · 720×1280, **sin pista de audio** | 26,96 s | 2,96 / 2,98 / 2,98 s | 200 (JPG) | Vertical, 298×530 / 332×590 / 348×619 |
| «Mil Voces, Un Corazón» | audio/mil-voces-un-corazon.mp3 | 248,83 s | 248,8 s (muestra 4:09) | 3,30 / 3,44 / 3,44 s | — | Reproductor propio, botón con `aria-pressed` |

- **Atributos de los cuatro vídeos:** `controls`, `playsinline`, `preload="metadata"`, sin `autoplay`, texto alternativo con enlace al MP4. El audio usa `preload="none"`.
- **La portada** se asigna con JavaScript al acercarse el vídeo (`data-poster`). Se ha comprobado que aparece en los cuatro vídeos y que la imagen responde 200. Sin JavaScript no hay portada (decisión documentada en el README).
- **Sin reproducción automática:** 5 s después de cargar, los cinco medios siguen en pausa y en 0 s (escritorio, tableta y Pixel 7).
- **Un solo medio a la vez:** al reproducir cada vídeo, ningún otro medio sonaba (`othersPlaying = 0` en los 12 casos). La canción suena y se pausa sola al empezar un vídeo con sonido («Música en pausa: se está reproduciendo un vídeo.»). Al empezar la canción se pausan los vídeos.
- **Error de carga, simulado en local con un `src` inexistente:**
  - Vídeo: correcto. Se oculta el reproductor y aparece «No se ha podido cargar el vídeo. Descargar el vídeo (MP4)», con `role="alert"` (`media/fallback-video-roto-pixel7.png`).
  - Audio: **incorrecto en `main`**. El estado queda en «En pausa.», sin aviso ni enlace (`media/main-audio-error-reproductor-pixel7.png`). **Corregido en PR #8** (`media/fix-audio-error-reproductor-pixel7.png`).
- **Subtítulos:** ningún vídeo tiene `<track>` y la web no ofrece transcripciones (ver el apartado 7).

## 5. Problemas encontrados

| # | Gravedad | Problema | Dónde | Estado |
|---|---|---|---|---|
| 1 | Media | Los vídeos con voz (3) no tienen subtítulos ni transcripción: incumple WCAG 2.2 · 1.2.2 (nivel A). axe y Lighthouse no lo detectan. | `#sindi`, `#comunicacion-institucional` | Pendiente: los subtítulos requieren una transcripción revisada por una persona |
| 2 | Media | Si el MP3 falla, el reproductor muestra solo «En pausa.», sin aviso comprensible ni enlace de descarga | `assets/js/site.js`, reproductor `#himno` | **PR #8** |
| 3 | Media-baja | La barra de escritorio marca dos apartados a la vez («El reto» + «Estrategia», «Formación» + «Hoja de ruta») o el apartado equivocado (Metodología, Multiformato e IA marcan «El reto») | `nav.links`, script de sección activa | **PR #7** |
| 4 | Baja | Nota de Sindi y Cato: «Arriba están las piezas de la serie ya revisadas», mientras sus fichas dicen «Antes de difundir: validar…» y la sentencia del TSJ está sin comprobar | `#sindi`, nota final | **PR #9** |
| 5 | Baja | La nota de la mediateca identifica como IA los vídeos, pero no la canción | `#audiovisual`, nota bajo la tabla | **PR #9** |
| 6 | Baja | «Identidad sonora» es la 2.ª sección de la página, pero la 10.ª del índice y la 7.ª de la barra | `#himno` | Decisión editorial pendiente |
| 7 | Baja | El README está desactualizado: describe 7 enlaces («Proyecto…», «Participación»), un bloque «equipo» en Campañas (quitado en el PR #6) y la «rama redesign/…» | `README.md` | **PR #10** |
| 8 | Informativa | El cartel de Servatur Altamar muestra los nombres de 12 personas (dato personal), con la autorización pendiente | `assets/posters/cartel-servatur-altamar.webp` | Pendiente de autorización |
| 9 | Informativa | Lighthouse: caché de 10 min (la impone GitHub Pages), DOM grande (1 575 elementos) e imágenes algo mayores que su tamaño en pantalla | — | Sin acción: no afecta a la puntuación de rendimiento |
| 10 | Informativa | `favicon.svg` incrusta el PNG oficial (no hay vector oficial) | raíz | Documentado; pendiente de recibir el SVG oficial |

No se han encontrado errores 404, errores de JavaScript, id duplicados, anclas rotas ni desbordamiento horizontal.

## 6. Correcciones realizadas (PR abiertos, sin fusionar)

Cada corrección está en su propia rama creada desde `main` 0273c27 y se ha vuelto a probar en local:

| PR | Rama | Qué cambia | Pruebas |
|---|---|---|---|
| [#7](https://github.com/ttttooonni/fesmc-canarias-presentacion/pull/7) | `fix/menu-seccion-activa` | Un solo apartado activo en la barra: «El reto» solo en `#reto`, «Estrategia» en 02–05 y «Formación» en `#participacion`. Al pulsar un enlace se marca su destino y al final de la página se marca el último bloque | html-validate 0, axe 0, sin desbordamiento a 360–1366 px; tabla antes/después en el PR |
| [#8](https://github.com/ttttooonni/fesmc-canarias-presentacion/pull/8) | `fix/audio-aviso-error` | Aviso `role="alert"` con enlace de descarga del MP3 si el audio no carga; el aviso ya no se sobrescribe | Audio roto: aviso y enlace visibles; audio normal: reproduce, solo un medio a la vez, axe 0 |
| [#9](https://github.com/ttttooonni/fesmc-canarias-presentacion/pull/9) | `fix/etiquetas-ia-sindi-mediateca` | «ya revisadas» → «incluidas en esta presentación, cada una con las validaciones que tiene pendientes»; la mediateca identifica la canción como generada con IA (Suno) | html-validate 0, axe 0 |
| [#10](https://github.com/ttttooonni/fesmc-canarias-presentacion/pull/10) | `docs/auditoria-postfusion` | README al día (navegación, orden y Campañas) y este informe en `docs/AUDITORIA-POSTFUSION.md` | Solo documentación |

Los PR #7 y #8 tocan zonas distintas de `site.js` y GitHub los marca como fusionables.

## 7. Pendientes que requieren validación humana

Ninguno de estos puntos tiene documentación en el repositorio que lo dé por resuelto. Todos siguen **PENDIENTES**.

| Elemento | Situación comprobada | Qué falta |
|---|---|---|
| Sindi y Cato: referencias jurídicas y sentencia del TSJ | La web lo marca: «Referencia jurídica pendiente de verificación… localizar y comprobar la sentencia original (número, fecha y cifras)». Sigue abierta la discrepancia anotada antes (7.500 € frente a 7.501 €). | Localizar la sentencia y validar el guion con asesoría jurídica |
| Subtítulos y transcripciones | 0 pistas `<track>` y ninguna transcripción en la web; la propia web lo presenta como «Propuesta». | Transcribir, revisar y añadir WebVTT a los 3 vídeos con voz (el de Servatur no tiene audio) |
| Canción: plan de Suno | La web dice «Canción generada con Suno: condiciones de uso pendientes de confirmar». Los metadatos del MP3 incluyen el nombre de la cuenta de Suno. | Confirmar el plan (el gratuito no permite uso comercial) y decidir si se publica una copia sin metadatos |
| Servatur Altamar: imagen y logotipos | La web lo marca: «Autorización de imagen y logotipos pendiente de confirmar» y «Pendiente de confirmar que el vídeo corresponde al centro de trabajo». El cartel muestra 12 nombres. | Autorización de las personas del cartel y de los titulares de los logotipos; el repositorio no documenta si el vídeo aéreo es real o generado |
| Material generado con IA | **Identificado:** vídeo institucional («Pieza generada con IA: la presentadora no es una persona real»), los dos de Sindi y Cato («Pieza elaborada con IA»), canción («generada con Suno»; en la mediateca tras el PR #9), nota de la mediateca y garantía de transparencia en IA. **Sin etiqueta:** la ilustración de Sindi y Cato («Ilustración original de los personajes»), sin procedencia documentada, y el vídeo aéreo de Servatur (ídem). | Confirmar la procedencia de la ilustración y del vídeo aéreo |
| Identidad corporativa | Los logotipos son los archivos oficiales documentados en `assets/brand/README.md`, sin redibujar ni recolorear; no existe negativo de FeSMC Canarias y la web no se lo inventa; rojo #E4002B oficial. | Confirmación de la Oficina de la Marca para el uso en una presentación pública, vectoriales oficiales y validar que «UGT Gran Canaria» y «UGT Canarias» (rótulos de los vídeos) son adecuados en una presentación de FeSMC Canarias |
| Vídeo institucional | La dirección (Edificio Hábitat, Playa del Inglés) concuerda con una fuente pública; servicios y horario sin verificar. Una presentadora sintética como cara de una oficina real. | Validar el uso |
| Orden de «Identidad sonora» | Ver el apartado 2. | Decidir la posición |

### Revisión editorial (para la Comisión Ejecutiva Regional)

- **Distingue lo que existe de lo que se propone.** Sí. «Ya existen: Herramientas digitales propias» (app del equipo y guía de marca; los enlaces responden 200) frente a «Propuestas futuras… Ninguna está implantada todavía», con insignia «Propuesta» en cada una. En la portada: «Propuesta pendiente de validación». En la Hoja de ruta: «Estas fases son una propuesta de trabajo, no un calendario aprobado».
- **Las demostraciones no se presentan como servicios implantados.** Sí. En el panel: «Demostración · datos ficticios… Es una maqueta ilustrativa, no una captura de un sistema operativo». En Multiformato: «Toda esta sección es una demostración». En cada maqueta: «Demostración · contenido de ejemplo, no es una publicación oficial». En la IA: «Esta web no incorpora inteligencia artificial ni automatizaciones». En Formación: «Esta web no anuncia ninguna convocatoria».
- **Cifras sin fuente.** No se han encontrado. Las cifras del panel (08 / 03 / 05) están marcadas como ficticias. El Pantone y el CMYK citan el manual de marca. Las duraciones y los pesos de los archivos (13,3 MB y 5,97 MB) y el tamaño del cartel (480×853) se han comprobado con los archivos.
- **Enfoque de las ocho islas.** Se mantiene: portada con las ocho islas, reto 04 «Llegar a todas las islas», letra de la canción, Participación «desde cada isla» y cierre «Ocho islas. Una Federación. Una voz».
- **Diferenciación.** Comunicación institucional (línea A), Sindi y Cato (B: «Es una línea audiovisual propia, separada de las campañas de centros de trabajo»), campañas (C: «no se mezclan campañas ni organizaciones») e identidad sonora (D) aparecen separadas en las secciones y en la mediateca.
- **Tono y narrativa.** Sindical, cercano y riguroso. El recorrido reto → estrategia → método → contenidos → identidad → ejecución es claro, salvo la posición de «Identidad sonora».
- **Sugerencias (no aplicadas, requieren decisión):**
  1. Mover «Mil Voces, Un Corazón» detrás de «Identidad visual», o justificarlo en el índice.
  2. El título «Vídeos de la serie · Sindi y Cato · Episodios disponibles» puede sonar a piezas ya difundibles; quizá «Episodios incluidos en la propuesta».
  3. «Campañas que ponen rostro al compromiso» se ilustra con un único ejemplo, cuyo permiso está pendiente.
  4. Las piezas rotuladas «UGT Canarias» o «UGT Gran Canaria» conviven con el marco «UGT FeSMC Canarias»: conviene explicarlo o validarlo.

## 8. Lighthouse y accesibilidad

Lighthouse 12.8.2, ejecutado a las 09:12 (hora de Canarias) contra la **URL pública** (informes HTML y JSON en `evidencias/lighthouse/`):

| Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Móvil | **99** | **100** | **100** | **100** | 1,8 s | 90 ms | 0 |
| Escritorio | **100** | **100** | **100** | **100** | 0,4 s | 0 ms | 0 |

- **axe-core** (WCAG 2.0/2.1/2.2 A y AA) en la web pública a 390 y 1366 px: **0 infracciones**. En las tres ramas corregidas: 0.
- **html-validate:** 0 errores en `main` y en las tres ramas.
- **JavaScript:** `node --check` correcto; consola sin errores ni avisos en todas las pruebas.
- **SEO y redes:**
  - `<title>` y `description` presentes.
  - El `canonical` y `og:url` apuntan a la URL pública.
  - `og:image` es una URL absoluta que responde **200**, con imagen JPEG de **1200×630** (igual que `og:image:width/height`) y `og:image:alt`.
  - Están `og:type`, `og:locale` (es_ES) y `og:site_name`, y `twitter:card=summary_large_image`. X utiliza las etiquetas OG como respaldo del título y la imagen.
  - No se ha comprobado la vista previa real en redes sociales.

## 9. Veredicto final

### APTO CON RESERVAS

La versión pública es exactamente el commit fusionado. Todos los recursos cargan, los cuatro vídeos y la canción se reproducen en escritorio y en Android emulado, sin reproducción automática y con un solo medio a la vez. El menú es accesible y funciona con teclado. No hay desbordamiento en ningún ancho. Lighthouse da 99–100 y axe, 0 infracciones.

Las reservas son estas:

- **Errores corregidos pero sin publicar:** el aviso de error del audio y el doble apartado activo de la barra, en los PR #7–#9.
- **Pendientes que solo puede cerrar una persona:** la sentencia del TSJ, los subtítulos (WCAG 1.2.2), el plan de Suno, las autorizaciones de Servatur, la procedencia de la ilustración y del vídeo aéreo, y la confirmación de uso de logotipos.

Ninguna reserva impide usar la web como presentación ante la Comisión Ejecutiva Regional, siempre que las piezas marcadas «antes de difundir» no se difundan fuera de ella hasta validarlas.

### Lo que no se ha podido probar

- Safari ni iOS reales.
- Firefox.
- Un dispositivo Android físico: se ha emulado el Pixel 7 en Chrome.
- Lectores de pantalla (NVDA, VoiceOver, TalkBack).
- El sonido real por altavoz: Chrome se ejecutó silenciado y se comprobó el avance del tiempo.
- Redes lentas.
- La vista previa real al compartir en WhatsApp, Facebook o X.

En algunas capturas de vídeo en reproducción, el contador de los controles nativos aparece en 0:00 porque la interfaz de Chrome sin pantalla no se refresca. El avance real se ha medido con `currentTime`.
