# Recursos de marca · assets/brand/

Todos los logotipos de esta carpeta son **archivos oficiales** facilitados por el equipo (18 originales recibidos en noviembre de 2026), ya procesados para la [guía de marca](https://ttttooonni.github.io/fesmc-canarias-marca/) (repositorio `fesmc-canarias-marca`, carpeta `app/public/logos/oficiales/`). No se han redibujado, recoloreado, deformado ni generado con IA. Las versiones `-600.webp` son reducciones proporcionales (600 px de ancho, WebP sin pérdida) para la web; los `.png` son los archivos completos para descargar.

| Archivo | Qué es | Origen (n.º de archivo oficial) | Fondos permitidos | Dónde se usa en la web |
| --- | --- | --- | --- | --- |
| `fesmc-canarias-color.png` · `fesmc-canarias-color-600.webp` | UGT FeSMC Canarias a todo color (transparente) | 16 | Blanco o claros. **No hay versión en negativo.** | Cabecera; sección Identidad |
| `ugt-horizontal-volumen.png` · `ugt-horizontal-volumen-600.webp` | UGT horizontal con volumen, versión principal (transparente) | 12 | Blanco o claros | Sección Identidad |
| `ugt-negativo-volumen.png` · `ugt-negativo-volumen-600.webp` | UGT negativo con volumen (letras blancas, símbolo con reserva blanca; transparente) | 09 | Rojo UGT y fondos oscuros | Portada (fondo oscuro); publicación de ejemplo y cierre (fondo rojo); sección Identidad |
| `fesmc-federal-negativo-sobre-rojo.png` · `fesmc-federal-negativo-sobre-rojo-600.webp` | UGT · FeSMC federal en negativo, ya montado sobre su rojo (#E52330), sin transparencia | 15 | Solo como lámina completa (lleva su propio fondo rojo) | Sección Identidad |
| `fesmc-federal-positivo.png` · `fesmc-federal-positivo-600.webp` | UGT · FeSMC federal en positivo sobre blanco, sin transparencia | 15 | Blanco | Disponible (no se usa todavía) |
| `simbolo-ugt-volumen.png` · `simbolo-ugt-volumen.webp` | Símbolo UGT con volumen, recortado del archivo oficial 12 con su reserva blanca | 12 | Blanco, claros, rojo y oscuros | Origen de los iconos y favicons |
| `icon-192.png`, `icon-512.png` | Símbolo oficial sobre transparente, para el manifiesto | 12 | — | `site.webmanifest` |
| `icon-maskable-512.png` | Símbolo oficial al 66 % sobre blanco, con margen de seguridad | 12 | — | `site.webmanifest` (purpose: maskable) |

En la raíz del repositorio:

- `favicon.ico` (16, 32 y 48 px) y `apple-touch-icon.png` (180 px, símbolo sobre blanco) se generan a partir de `simbolo-ugt-volumen.png` sin alterar sus colores.
- `favicon.svg` **no es un vector oficial**: es un SVG que incrusta el PNG oficial del símbolo (64 px), porque no se dispone del original vectorial. Cuando llegue el SVG oficial, conviene sustituirlo.
- `site.webmanifest` usa rutas relativas.

## Colores

| Color | Valor | Estado |
| --- | --- | --- |
| Rojo UGT | **#E4002B** · Pantone 185 C · C0 M95 Y80 K0 | **Oficial** (manual de marca UGT, p. 6) |
| Blanco | #FFFFFF | Contraste |
| Rojo oscuro para texto pequeño y hover | #B3001F | Elección de diseño (no oficial), para cumplir contraste AA en textos pequeños sobre gris claro |
| Gris oscuro (textos) | #1E2126 · #2B2F36 · fondo de portada #16181C | Elección de diseño (no oficial) |
| Grises de apoyo | #545A63 · #E1E3E6 · #F4F4F5 | Elección de diseño (no oficial) |
| Secundarios de estado y categoría | azul #1D4E9A (propuesta), verde #11683F (ya existe), ámbar #7A4800 (demostración), violeta #5A3D9E, turquesa #0E6F73 (Sindi y Cato) | Elección de diseño (no oficial), solo para distinguir módulos, estados y categorías |

Notas medidas en los archivos: los PNG de FeSMC Canarias llevan el CMYK oficial convertido a pantalla (#E61A30) y la lámina federal de FeSMC usa #E52330. No se corrigen: se usan tal como vienen.

## Tipografía

La tipografía corporativa de UGT es **Panton** (comercial, no incluida). Se usa **Roboto**, alternativa indicada en el manual de marca (p. 19), alojada en `assets/fonts/roboto-var-latin.woff2`: fuente variable de pesos 400–900, recortada a caracteres latinos (≈30 KB). Roboto se distribuye con licencia abierta de Google Fonts (SIL Open Font License 1.1). Sin peticiones a servidores externos.

## No usar

- Los archivos oficiales 10 y 11 (símbolo pequeño): su rojo es #E20512, fuera de marca.
- Ninguna versión de UGT FeSMC Canarias sobre rojo u oscuro: no existe negativa. En esos fondos, usar el negativo de UGT o el de FeSMC federal, o el logotipo a color sobre una placa blanca.
- Ningún logotipo redibujado, recoloreado, estirado o generado con IA.

## Pendiente de recibir (Oficina de la Marca)

- Versión en negativo de UGT FeSMC Canarias (y de FeSMC Canarias Tenerife), si existe.
- Originales vectoriales (SVG, AI o EPS) de UGT, FeSMC federal y FeSMC Canarias, para sustituir los PNG y hacer un `favicon.svg` vectorial.
- Confirmación de uso de los logotipos en esta presentación pública.
