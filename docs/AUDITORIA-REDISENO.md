# Auditoría previa al rediseño integral · UGT FeSMC Canarias

Fecha: 9 de diciembre de 2026 (hora de Canarias, UTC+0) · Rama: `redesign/web-premium-integral`
Copia de seguridad: etiqueta `backup-antes-rediseno-2026-12-09` (= `main` 477cee7).

Revisado **antes de programar**: `main` (477cee7), PR #1 `sindi-y-cato-video`, PR #2 `himno-mil-voces` y la rama de integración `integracion-materiales-2027` (auditoría del ZIP, reorganización de `assets/`, nuevas secciones). Las comprobaciones de `main` se han hecho en local, servido bajo `/fesmc-canarias-presentacion/`, con Chrome sin interfaz a 360, 390, 768, 1024 y 1366 px, un script que comprueba cada recurso referenciado, axe-core 4.x, html-validate y Lighthouse (móvil).

## Arquitectura encontrada

- Web estática de una sola página: `index.html` (≈67 KB en `main`, ≈90 KB en la rama de integración) con todo el CSS y el JavaScript en línea. Sin dependencias, sin compilación. GitHub Pages sirve `main`.
- Tipografía Roboto variable autoalojada (`assets/fonts/`). Logotipos oficiales en `assets/brand/` con README de fondos permitidos. Favicons y `site.webmanifest` en la raíz.
- Secciones de `main`: cabecera, portada, 01 El reto, 02 Propuesta, 03 Panel de ejemplo, 04 Metodología, 05 Multiformato, 06 IA aplicada, 07 Sindi y Cato, 08 Campañas (Servatur Altamar), 09 Identidad visual, 10 Siguientes pasos, cierre y pie.

## Resultados medidos en `main`

| Prueba | Resultado |
|---|---|
| Recursos referenciados | 2 rotos: `assets/sindi-y-cato-thumb.jpg` y `assets/sindi-y-cato-divulgacion.mp4` (404). El bloque de vídeo de Sindi y Cato se publicó sin sus archivos: el reproductor sale en negro. |
| Consola | 3–4 errores «404 Not Found» por esos dos archivos en todas las anchuras. |
| Vídeos | Servatur Altamar reproduce (2,5 s avanzados, readyState 4). Sindi y Cato no carga (readyState 0). |
| Enlaces internos | 0 anclas rotas, 0 id duplicados. Externos: app del equipo y guía de marca, con `rel="noopener"`. |
| Desbordamiento horizontal | Ninguno (360–1366 px). |
| axe-core (WCAG 2.2 A/AA) | 0 infracciones a 390 px; 1 a 1366 px: `label-content-name-mismatch` en el logotipo de la cabecera (el nombre accesible no contiene el texto visible «Comunicación digital»). |
| html-validate (recommended) | 0 errores. |
| Lighthouse móvil | Rendimiento 98 · Accesibilidad 100 · Buenas prácticas 96 (por los 404) · SEO 100 · LCP 2,3 s · CLS 0 · 239 KiB. |

## Rama de integración (PR #4) revisada

`integracion-materiales-2027` (d374b25) incorpora PR #1 y PR #2, reorganiza `assets/` y añade Recursos audiovisuales, identidad sonora y Formación y participación. Resuelve el P0 (vídeo de Sindi y Cato) y el punto 6 (campañas separadas de otras líneas). El rediseño parte de esa rama y conserva sus rutas, textos, avisos y la auditoría de materiales.

## Problemas detectados y prioridad

**P0 · bloqueante**
1. Vídeo de Sindi y Cato roto en producción (archivos ausentes en `main`). Lo resuelven PR #1 y la rama de integración, en la que se basa este rediseño.

**P1 · importante**
2. Navegación móvil: por debajo de 1120 px el menú es una tira de enlaces con desplazamiento lateral; parte de las opciones queda oculta («M…» cortado a 390 px) y no hay menú desplegable accesible. No hay indicador de sección activa ni botón para volver arriba.
3. Portada: el titular no es el concepto creativo pedido («Una Federación. Ocho islas. Una voz que conecta»), solo hay una llamada a Sindi y Cato indirecta y la ilustración en órbita solapa sus etiquetas en móvil («Trabajo en equipo» queda tapada por el círculo central a 360–390 px). No hay ningún elemento que represente las ocho islas.
4. Metodología: 4 pasos estáticos; el brief pide 6 fases (Escuchar, Planificar, Crear, Validar, Difundir, Medir) con timeline interactivo y desplegables.
5. El reto y La propuesta: dos listas y una cuadrícula de módulos genéricas; faltan las líneas pedidas (comunicación institucional, divulgación laboral, formación, participación territorial) y una composición editorial.
6. Campañas: en `main` la «galería editorial» mezcla dentro de Campañas piezas institucionales y de Sindi y Cato, cita archivos que no están en el repositorio (86444, 338343…, 86504) y dice «ocho archivos», lo que ya no coincide con la auditoría de materiales. La rama de integración separa estos contenidos; el rediseño parte de ella.
7. Exceso de tarjetas y bloques muy largos (Multiformato ≈1.900 px, IA ≈1.900 px, Sindi ≈2.200 px, Campañas ≈2.400 px de alto a 1366 px): mucha lectura seguida y poca jerarquía.
8. Contenido audiovisual sin subtítulos ni transcripción (WCAG 1.2.2). No hay transcripción revisada por una persona en el repositorio, así que no se pueden publicar subtítulos sin inventar texto: queda como pendiente.

**P2 · mejora**
9. SEO social: faltan Open Graph, Twitter Card y URL canónica.
10. Textos de 11 px en etiquetas (DEMOSTRACIÓN, píldoras, «UGT · FeSMC» del círculo de la portada): por debajo del mínimo cómodo de 12 px.
11. El rojo aparece como fondo completo en el cierre y en elementos repetidos; el brief pide usarlo como acento.
12. CSS y JS en línea dentro de un HTML de 90 KB: difícil de mantener y sin caché entre visitas. Se justifica separarlos en archivos propios sin añadir dependencias.
13. Panel de ejemplo con cifras (08, 03, 05): están marcadas como ficticias, pero conviene reforzar la etiqueta de demostración para que no se lean como resultados.

## Recursos comprobados

- Existen y responden 200 en local: logotipos de `assets/brand/` (se usan solo las versiones del README; los símbolos pequeños fuera de marca no se usan), fuente, favicons, manifiesto, cartel y vídeo de Servatur Altamar, ilustración de Sindi y Cato.
- No existe logotipo negativo de FeSMC Canarias: sobre fondo oscuro o rojo se usa el negativo de UGT o el negativo federal de FeSMC, o el logotipo en color de FeSMC Canarias sobre placa blanca.
- La canción «Mil Voces, Un Corazón» está en el repositorio solo a partir de PR #2 / integración; sus condiciones de uso de Suno siguen pendientes de confirmar el plan con el que se generó. Se presenta como «recurso musical del proyecto», no como himno oficial.
- Material clasificado E por la auditoría de integración (79403, 83947, 85949): no se publica.
