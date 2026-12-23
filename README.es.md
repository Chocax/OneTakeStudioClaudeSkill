<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="previews/hero-dark.webp">
    <img src="previews/hero-light.webp" alt="One Take Studio, una pelota roja salta sobre trece letras y cada una es un mundo animado distinto" width="100%">
  </picture>
</p>

<p align="center"><b>Una skill de Claude que convierte una idea en un video corto, en una sola toma.</b><br>Dibujado, animado y musicalizado en código. Sale en MP4.</p>

<p align="center"><a href="README.md">English</a> &nbsp; <a href="#los-videos">Los videos</a> &nbsp; <a href="#instálala">Instálala</a> &nbsp; <a href="#haz-el-tuyo">Haz el tuyo</a></p>

## Cómo funciona

<p align="center"><img src="previews/how-es.svg" alt="Una línea continua dibuja seis pasos: idea, estilo, guion, cuadros, sonido, video" width="100%"></p>

Tú pones la idea. Claude acuerda contigo el estilo y el guion, arma el video como una página web, lo revisa cuadro por cuadro, compone la música y te entrega el video con su proyecto editable.

Hay una regla que manda: **ningún video se puede parecer a otro.** Antes de dibujar, la skill llena una ficha de identidad y la compara con los videos anteriores.

## Los videos

Haz clic en cualquiera para verlo con sonido.

### Wiro

<a href="examples/Wiro/Wiro.mp4"><img src="previews/Wiro.webp" alt="Partículas brillantes y pantallas de celular sobre negro" width="100%"></a>

El lanzamiento de una app de dinero programable, y el proyecto donde nació este método.

**48 s**, pantallas del producto bajo una aurora, electrónica

[Ver](examples/Wiro/Wiro.mp4) &nbsp; [Abrir el proyecto](examples/Wiro)

### Follow the Signal

<a href="examples/AngularSignals/AngularSignals.mp4"><img src="previews/AngularSignals.webp" alt="Un punto brillante baja por un árbol de componentes" width="100%"></a>

Un valor cambia en una app de Angular. La cámara lo sigue hasta el único lugar que necesita enterarse.

**32 s**, espacio blanco, una línea y un punto, marimba

[Ver](examples/AngularSignals/AngularSignals.mp4) &nbsp; [Abrir el proyecto](examples/AngularSignals)

### Hold the Vowel

<a href="examples/HoldTheVowel/HoldTheVowel.mp4"><img src="previews/HoldTheVowel.webp" alt="La palabra GOL se estira mientras dura el grito" width="100%"></a>

En 1990 un narrador colombiano gritó "gol" 29 veces seguidas. Esta letra funciona igual: las consonantes golpean, las vocales se sostienen.

**60 s**, letras dibujadas en código, cumbia, con trombones haciendo el grito

[Ver](examples/HoldTheVowel/HoldTheVowel.mp4) &nbsp; [Abrir el proyecto](examples/HoldTheVowel)

### The Only Thing That Didn’t Shrink

<a href="examples/DidntShrink/DidntShrink.mp4"><img src="previews/DidntShrink.webp" alt="Una familia de plastilina pasa frente a vallas cada vez más pequeñas" width="100%"></a>

El chocolate se achicó. Las papas vienen con más aire. Una campaña en la calle para lo único que sigue del mismo tamaño.

**48 s**, calle 3D de plastilina en three.js, un vals que pierde su banda mientras las vallas se encogen

[Ver](examples/DidntShrink/DidntShrink.mp4) &nbsp; [Abrir el proyecto](examples/DidntShrink)

### Stick to Tractors

<a href="examples/StickToTractors/StickToTractors.mp4"><img src="previews/StickToTractors.webp" alt="Un tractor se convierte en superdeportivo sobre un afiche rojo" width="100%"></a>

Cómo un fabricante de tractores terminó haciendo superdeportivos, después de una pelea que cada quien cuenta distinto.

**44 s**, serigrafía italiana de los 60, cada cambio de escena es un círculo, surf de espías

[Ver](examples/StickToTractors/StickToTractors.mp4) &nbsp; [Abrir el proyecto](examples/StickToTractors)

## Instálala

```
git clone https://github.com/Chocax/OneTakeStudioClaudeSkill.git
cp -r OneTakeStudioClaudeSkill/skills/* ~/.claude/skills/
```

Eso es para Claude Code. En la app de Claude, descarga los dos zip de la [última versión](https://github.com/Chocax/OneTakeStudioClaudeSkill/releases/latest) y agrégalos desde tus ajustes de skills.

| Skill | Qué hace |
| --- | --- |
| `one-take-studio` | El método: ficha de identidad, guion, reglas de la toma única, revisión de cuadros |
| `video-efectos-sonido` | El sonido: biblioteca de efectos y mezcla. La primera la necesita |

## Haz el tuyo

> Usa OneTakeStudio para hacer un video de lanzamiento de 40 segundos para mi app. Aquí están el repo y el logo.

> Haz uno vertical para una panadería. Que parezca un cuaderno animado a mano, con piano.

> Cuenta cómo empezó esta empresa, con estilo de libro de bolsillo de los 70.

## Renderizar un ejemplo

Necesitas Node 22 y FFmpeg.

```
cd OneTakeStudioClaudeSkill/examples/HoldTheVowel
npx hyperframes preview
npx hyperframes render --output film.mp4
```

## Créditos

- `video-efectos-sonido` viene de [motion-graphics](https://github.com/Barty-Bart/motion-graphics), de Bart, con un método de [Vox](https://x.com/Voxyz_ai/status/2109358372873183564).
- Renderizado con [HyperFrames](https://github.com/heygen-com/hyperframes) y [GSAP](https://gsap.com). Parte del método de dirección de arte está inspirada en [Cinetic](https://github.com/Leonxlnx/cinetic).
- Estos videos no son oficiales. Ninguna marca los hizo, los pagó ni los aprobó. El logo de Angular es del equipo de Angular y se usa con licencia CC BY 4.0.
- Las fuentes, letras y licencias están en la carpeta de cada video. Efectos de sonido: [licencias](skills/video-efectos-sonido/LICENSES.md).

## Licencia

[MIT](LICENSE) para lo que se hizo aquí. Lo de otras personas conserva sus propios términos: mira [THIRD_PARTY.md](THIRD_PARTY.md).

Hecho por [Chocax](https://github.com/Chocax) con Claude.
