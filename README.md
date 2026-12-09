# UGT FeSMC Canarias — Presentación pública

Versión 2.0 de la web estática de presentación de la propuesta de comunicación digital.

## Qué presenta

- El reto de coordinación y organización de contenidos.
- La propuesta de trabajo: campañas, calendario editorial, biblioteca, revisión y evaluación.
- Una maqueta visual de panel con datos expresamente ficticios.
- Un flujo de trabajo desde la propuesta hasta la publicación.
- La línea audiovisual divulgativa «Sindi y Cato».
- Una sección de campaña del Hotel Servatur Altamar con los nombres reproducidos del cartel facilitado.
- Galería audiovisual de Servatur Altamar (cartel ampliable y vídeo vertical bajo demanda) y referencia a los ocho vídeos recibidos; los demás siguen pendientes de revisión y publicación web.
- Una propuesta de fases para validar e implantar el proyecto gradualmente.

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

## Alcance, privacidad y rigor

- Es una presentación pública, no el espacio interno de trabajo.
- Los datos del panel son ejemplos ficticios, no métricas reales.
- No incluye acceso ni autenticación a la herramienta interna.
- No publicar datos personales, borradores, documentación interna ni credenciales.
- Confirmar autorización de logotipos, fotografías y materiales de terceros antes de utilizarlos.
- La sección Servatur Altamar reproduce el cartel aportado; comprobar autorización de imagen y vigencia de la candidatura antes de difundirlo.
- Solo el vídeo aéreo de Servatur Altamar está alojado y se reproduce en la web; los otros siete vídeos recibidos no. Revisar derechos de imagen, audio y consentimiento, y optimizar los archivos antes de publicarlos.
- Revisar y validar los textos institucionales antes de presentarla como comunicación oficial.
- Los contenidos laborales y sindicales deben contrastarse con fuentes fiables antes de su difusión.

## Tecnología y edición

- HTML y CSS estáticos.
- Diseño responsive para móvil, tableta y escritorio.
- Sin dependencias externas, compilación ni backend. Un script mínimo (sin librerías) abre el cartel ampliado; sin JavaScript el resto de la web funciona igual.
- Para editar, modifica `index.html` y realiza un commit en `main`.
