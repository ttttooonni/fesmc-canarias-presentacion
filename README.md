# UGT FeSMC Canarias — Presentación pública

Versión 3.0 de la web estática de presentación de la propuesta de comunicación digital: identidad UGT, comunicación multiformato, inteligencia artificial aplicada con revisión humana y la serie divulgativa «Sindi y Cato».

## Qué presenta

Orden de la página (`index.html`, anclas entre paréntesis):

1. Portada (`#inicio`).
2. El punto de partida (`#reto`).
3. La propuesta: seis módulos (`#propuesta`).
4. Panel de ejemplo con datos ficticios (`#demo`).
5. Metodología (`#metodo`).
6. **Una información. Múltiples formas de comunicar** (`#multiformato`): una pieza de origen, diez formatos y cinco maquetas (artículo web, publicación cuadrada, guion de vídeo vertical, newsletter y boletín de audio), todas marcadas «Demostración · contenido de ejemplo, no es una publicación oficial».
7. **Inteligencia artificial aplicada** (`#ia`): diez posibilidades reales, el principio de revisión humana, herramientas que ya existen (app del equipo y guía de marca, que no usan IA) separadas de las propuestas futuras, y reglas de uso.
8. **Sindi y Cato** (`#sindi`): ilustración original de los personajes, seis posibilidades de uso presentadas como propuesta y la pieza audiovisual de la serie (`#sindi-video`).
9. Campañas (`#campanas`), con los bloques A (campañas de centros de trabajo, `#campanas-centros`), B (comunicación institucional, `#comunicacion-institucional`) y C (Sindi y Cato).
10. **Identidad visual** (`#identidad`): logotipos oficiales sobre fondos claros, oscuros y rojos, y colores.
11. Siguientes pasos (`#pasos`) y cierre.

Contenidos:

- El reto de coordinación y organización de contenidos.
- La propuesta de trabajo: campañas, calendario editorial, biblioteca, revisión y evaluación.
- Una maqueta visual de panel con datos expresamente ficticios.
- Cómo una misma información se convierte en diez formatos, con maquetas de demostración.
- Posibilidades reales de la inteligencia artificial, siempre con revisión humana, y qué herramientas existen ya frente a lo que es propuesta.
- Un flujo de trabajo desde la propuesta hasta la publicación.
- La línea audiovisual divulgativa «Sindi y Cato».
- Una sección de campaña del Hotel Servatur Altamar con los nombres reproducidos del cartel facilitado.
- Galería audiovisual de Servatur Altamar (cartel ampliable y vídeo vertical bajo demanda) y referencia a los ocho vídeos recibidos; los demás siguen pendientes de revisión y publicación web.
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
| `index.html` | Toda la web: HTML, CSS y un script mínimo (cartel ampliado y aparición suave de bloques). |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` | Iconos a partir del símbolo oficial de UGT. `favicon.svg` incrusta el PNG oficial (no hay vector original). |
| `site.webmanifest` | Manifiesto con rutas relativas e iconos de `assets/brand/`. |
| `assets/brand/` | Logotipos oficiales e iconos, con su README. |
| `assets/fonts/roboto-var-latin.woff2` | Roboto variable, recortada a caracteres latinos. |
| `assets/sindi-y-cato.webp` | Ilustración original de Sindi y Cato (de la app del equipo), sin modificar. |
| `assets/cartel-servatur-altamar.webp`, `assets/servatur-altamar-aerea.mp4`, `assets/servatur-altamar-aerea-thumb.jpg`, `assets/README-PUBLICACION.md` | Material de la campaña Servatur Altamar. |
| `assets/sindi-y-cato-divulgacion.mp4`, `assets/sindi-y-cato-thumb.jpg` | Pieza audiovisual de Sindi y Cato y su miniatura. |

## Publicación con GitHub Pages

1. Abre el repositorio y entra en **Settings → Pages**.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/(root)`.
4. Pulsa **Save** y espera a que GitHub complete el despliegue.

URL prevista: https://ttttooonni.github.io/fesmc-canarias-presentacion/

La URL solo debe considerarse publicada cuando GitHub Pages confirme el despliegue y se pueda abrir correctamente.

## Material multimedia (campaña Servatur Altamar)

Archivos alojados en `assets/` y enlazados desde la sección `#campanas` de `index.html` (bloque «Campañas sindicales de centros de trabajo»):

| Archivo | Descripción |
| --- | --- |
| `assets/cartel-servatur-altamar.webp` | Cartel de campaña, WebP 480 × 853 px. Se muestra con carga diferida y se amplía al pulsarlo (`<dialog>`, se cierra con Esc). |
| `assets/servatur-altamar-aerea.mp4` | Plano aéreo vertical del hotel y su entorno: H.264 High, yuv420p, 720 × 1280 px, 27 s, sin audio, 3,1 MB, con `moov` al principio (carga rápida). |
| `assets/servatur-altamar-aerea-thumb.jpg` | Miniatura (poster) del vídeo, 480 × 853 px. |
| `assets/README-PUBLICACION.md` | Nota de publicación que acompañaba al material. |

El vídeo usa `preload="none"`, controles nativos y no se reproduce automáticamente: no se descarga hasta que la persona pulsa «play».

Los otros vídeos recibidos (Sindi y Cato, comunicación general, otras candidaturas u organizaciones) **no** están en el repositorio ni en la galería de Servatur Altamar hasta que se clasifiquen. La web distingue tres bloques: A) campañas de centros de trabajo, B) comunicación institucional de UGT FeSMC Canarias y C) serie «Sindi y Cato» (`#sindi`).

Pendiente antes de difundir: confirmar la autorización de uso del cartel, los logotipos y la imagen de las personas que aparecen, y que el vídeo corresponde al centro de trabajo y puede difundirse públicamente.

### Pieza audiovisual «Sindi y Cato» (`#sindi-video`)

Archivos alojados en `assets/` y enlazados desde el bloque `#sindi-video`, dentro de la sección `#sindi` (bloque C, serie «Sindi y Cato»), separado de la galería de Servatur Altamar:

| Archivo | Descripción |
| --- | --- |
| `assets/sindi-y-cato-divulgacion.mp4` | Pieza vertical de la serie: H.264 High, yuv420p, 540 × 950 px (≈ 9:16), 24 fps, audio AAC-LC estéreo 44,1 kHz, 60,05 s (se muestra como 1:00), 5,97 MB, con `moov` al principio (carga rápida). Sin recodificar. |
| `assets/sindi-y-cato-thumb.jpg` | Miniatura (poster) del vídeo, JPG 540 × 950 px, 83 KB. |

El reproductor usa `preload="none"`, controles nativos, `playsinline` y la miniatura como portada; no se reproduce automáticamente y no se descarga hasta que la persona pulsa «play». Debajo hay un enlace para descargar el MP4. El encuadre usa `aspect-ratio:540/950` con `object-fit:contain`.

Tema, según lo que se ve y se oye en la pieza: una conversación entre Sindi y Cato sobre trabajadoras que, tras muchos años, se encuentran con que «ya no cuentan con ellas»; una trabajadora de supermercado acude a la oficina de UGT FeSMC Canarias de Maspalomas porque la han despedido; y un cierre que presenta «Un caso real en Canarias» con una referencia a una sentencia del TSJ de Canarias. Las referencias jurídicas, los rótulos, el audio y los derechos de imagen y sonido están **pendientes de revisión**; la web no recoge ninguna conclusión jurídica de la pieza.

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
- Además del vídeo aéreo de Servatur Altamar, la web aloja la pieza audiovisual de Sindi y Cato (`#sindi-video`); los demás vídeos originales recibidos no están alojados. Revisar derechos de imagen, audio y consentimiento, y optimizar los archivos antes de publicarlos.
- Revisar y validar los textos institucionales antes de presentarla como comunicación oficial.
- Los contenidos laborales y sindicales deben contrastarse con fuentes fiables antes de su difusión.

## Tecnología y edición

- HTML y CSS estáticos, con la tipografía y todos los recursos alojados en el propio repositorio (sin peticiones a terceros).
- Diseño responsive para móvil, tableta y escritorio.
- Sin dependencias externas, compilación ni backend. Un script mínimo (sin librerías) abre el cartel ampliado y hace aparecer los bloques con suavidad; sin JavaScript la web se ve completa. Las animaciones se desactivan con «reducir movimiento».
- Para editar, modifica `index.html` y realiza un commit en `main`.

## Comprobaciones

- `npx html-validate@8 index.html` sin errores.
- Capturas y pruebas automáticas (enlaces internos, imágenes, vídeo, cartel ampliado, desbordamiento horizontal, contraste con axe-core) en móvil 390 px, tableta 820 px y escritorio 1366 px.

## Pendiente

- Versión en negativo de UGT FeSMC Canarias y originales vectoriales de los logotipos (ver `assets/brand/README.md`).
- Confirmar la autorización de uso de los logotipos en esta presentación pública.
- Revisar y validar los textos de ejemplo antes de usar cualquier maqueta como pieza real.
- Revisar el material audiovisual recibido de Sindi y Cato antes de publicarlo: contenido jurídico (referencia a una sentencia del TSJ de Canarias), rótulos, audio y derechos/autorizaciones de imagen y sonido.
