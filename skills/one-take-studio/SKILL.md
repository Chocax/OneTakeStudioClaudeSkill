---
name: one-take-studio
description: OneTakeStudio. Crea un video de lanzamiento o presentación de 15 a 60 segundos para una app, web, marca o idea, en una sola toma, con guion, música, efectos y una identidad visual propia en cada video, renderizado de código a MP4. Úsala cuando pidan un "one take", un video de lanzamiento, una película de producto, un anuncio animado o "un video como el de Wiro", también vertical, en otro estilo, con otra música, con un design.md o en otro idioma. Para un promo de menos de 15 segundos usa video-promo-rapida; para mostrar un software paso a paso, video-demo-producto.
---

# OneTakeStudio

Un video de lanzamiento en una sola toma, con una identidad que no se repite.

El resultado es un MP4 terminado, el guion usado y el proyecto editable. `ejemplos/` trae tres películas completas:

- `wiro/` (48 s, 16:9): fondo negro, luces de color, pantallas de celular, electrónica.
- `angular/` (32 s, 16:9): fondo blanco, un árbol dibujado y una señal que guía la cámara, marimba.
- `tractor/` (44 s, 16:9): afiche italiano de los 60 en serigrafía, historia real de una marca sin usar su logo, spy-surf.

Sirven de referencia de estructura y técnica. No reutilices su marca, textos, historia ni aspecto en otro proyecto.

## 1. Reunir lo real

Antes de diseñar, busca y lee:

- **Producto:** repo, web publicada, capturas o fotos. Reconstruye las pantallas con su HTML, CSS, íconos, textos y cifras reales. No inventes pantallas, clientes, cifras ni premios.
- **Marcas ajenas:** revisa sus reglas de uso antes de empezar. Con licencia abierta, usa el logo oficial, da crédito y pon "video no oficial". Sin permiso, no hagas su anuncio: usa una marca inventada.
- **Marca:** logo, colores y letra del proyecto. Si hay un `design.md` (o parecido), toma de ahí colores, tipografía, radios, espacios y tono. Si describe una marca ajena, usa solo el estilo, no su logo ni su nombre, salvo que su licencia lo permita.
- **Encargo:** público, duración, formato (16:9, 9:16, 1:1), idioma, estilo, música y dónde se publica.

Pregunta en un solo mensaje solo lo que cambie el video y no puedas averiguar. Por defecto: 1080p, de 20 a 45 s, con música y sin voz. Elige formato y cuadros por segundo según el concepto y dónde se publica.

## 2. Escribir el guion

Parte de `referencias/plantilla-guion.md` y mira `referencias/guion-wiro.md` como ejemplo lleno. Reglas:

- Alguien o algo concreto a quien seguir (persona, objeto o situación) en los primeros 4 segundos.
- La idea o el producto se entiende antes del segundo 10 y se demuestra a la vista.
- Un titular por escena, de 2 a 6 palabras, que dura quieto al menos 1,5 s.
- Las cifras cuadran entre sí. Las externas llevan fuente en pantalla y se verifican.
- Si es un prototipo, dilo en el cierre.

Entrega el guion y sigue con el video sin esperar, salvo que pidan aprobarlo.

## 3. Darle identidad propia

Antes de escribir código, llena la ficha de `referencias/identidad.md`. Compárala con los videos anteriores del usuario y con los de `ejemplos/`: tiene que cambiar en al menos seis de las ocho casillas. Si al cambiarle el logo el video serviría para otra marca, el concepto todavía es genérico: busca otro.

## 4. Construir

Si están las skills de HyperFrames (`hyperframes:hyperframes`), cárgalas y úsalas. Técnica del ejemplo:

- Un `index.html` con todo y un `film.js` con una línea de tiempo GSAP pausada, registrada en `window.__timelines.main`. Todo depende solo del tiempo: sin `Date.now()`, azar sin semilla ni peticiones de red.
- **Una sola cámara:** la función `ph(px, py, escala, sx, sy)` lleva un punto de la pantalla a un punto del cuadro.
- **Se entra a cada escena por un objeto que ya está en pantalla:** el botón crece y se vuelve el fondo, la tarjeta se encoge y se vuelve el logo.
- En apps de celular usa un punto de toque; en software de escritorio, un cursor. Siempre en curva, y el toque causa lo que sigue.
- La cámara puede seguir al objeto guía (`angular/`) o todo puede dibujarse en un canvas (`tractor/`).
- Fondos y partículas en un canvas. Los degradados grandes se dibujan pequeños y se amplían, porque dibujarlos a tamaño completo vuelve lentísimo el render.
- Letra y GSAP en archivos locales dentro de `assets/`.

## 5. Sonido

- Si dan una pista, úsala, mide sus golpes y ajusta las escenas a ellos. Recuerda que necesitan derecho a publicarla.
- Si no, compón una nueva en código. Los `score.py` de `ejemplos/` muestran electrónica, marimba y jazz, y mezclan los efectos libres de la skill hermana `video-efectos-sonido`. Cambia género, tempo, acordes e instrumentos en cada video, no solo las notas.
- Pon los golpes fuertes en los cambios de escena. Mezcla final cerca de -14 LUFS y pico por debajo de -1 dB. No puedes oírla: dilo y pide que la escuchen.

## 6. Revisar y entregar

1. `scripts/fotogramas.mjs` saca cuadros sueltos (`ANCHO=1080 ALTO=1920` para vertical): mira todas las escenas y los dos lados de cada transición. Prueba también sin sonido y en tamaño de celular: la idea debe entenderse. Corrige textos cortados, choques, saltos y cifras.
2. Renderiza (48 s a 60 fps tarda unos 9 minutos sin tarjeta gráfica: córrelo en segundo plano) y comprime a H.264, de 14 a 25 MB para web.
3. Revisa cuadros del MP4 final, duración y volumen.
4. Entrega el MP4, el guion y el proyecto en zip. Di qué cifras son de ejemplo y qué falta confirmar.

Otro idioma: traduce textos, formatos de moneda y pantallas, vuelve a medir los anchos y renderiza aparte. Vertical: recompón cada escena, no recortes.
