<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="previews/hero-dark.webp">
    <img src="previews/hero-light.webp" alt="One Take Studio, a red ball bounces over thirteen letters and each one is its own animated world" width="100%">
  </picture>
</p>

<p align="center"><b>A Claude skill that turns an idea into a short film, in one take.</b><br>Drawn, animated and scored in code. Rendered to MP4.</p>

<p align="center"><a href="README.es.md">Español</a> &nbsp; <a href="#the-films">The films</a> &nbsp; <a href="#install-it">Install it</a> &nbsp; <a href="#make-yours">Make yours</a></p>

## How it works

<p align="center"><img src="previews/how-en.svg" alt="One continuous line draws six steps: brief, look, script, frames, sound, film" width="100%"></p>

You bring the idea. Claude agrees a look and a script with you, builds the film as a web page, checks it frame by frame, writes the music and hands you the video with its editable project.

One rule holds it together: **no two films may look alike.** Before drawing anything, the skill fills in an identity sheet and compares it with the films that came before.

## The films

Click any preview to watch it with sound.

### Wiro

<a href="examples/Wiro/Wiro.mp4"><img src="previews/Wiro.webp" alt="Glowing particles and phone screens on black" width="100%"></a>

The launch film for a programmable money app, and the project where this method started.

**48 s**, product screens under an aurora, electronic

[Watch](examples/Wiro/Wiro.mp4) &nbsp; [Open the project](examples/Wiro)

### Follow the Signal

<a href="examples/AngularSignals/AngularSignals.mp4"><img src="previews/AngularSignals.webp" alt="A glowing dot travels down a tree of components" width="100%"></a>

One value changes in an Angular app. The camera follows it to the only place that needs to know.

**32 s**, white space, one line and one dot, marimba

[Watch](examples/AngularSignals/AngularSignals.mp4) &nbsp; [Open the project](examples/AngularSignals)

### Hold the Vowel

<a href="examples/HoldTheVowel/HoldTheVowel.mp4"><img src="previews/HoldTheVowel.webp" alt="The word GOL stretches as the shout goes on" width="100%"></a>

In 1990 a Colombian radio commentator shouted "gol" 29 times in a row. This typeface works the same way: consonants hit, vowels hold.

**60 s**, letters drawn in code, cumbia, with trombones doing the shouting

[Watch](examples/HoldTheVowel/HoldTheVowel.mp4) &nbsp; [Open the project](examples/HoldTheVowel)

### The Only Thing That Didn’t Shrink

<a href="examples/DidntShrink/DidntShrink.mp4"><img src="previews/DidntShrink.webp" alt="A clay family walks past posters that keep getting smaller" width="100%"></a>

Chocolate bars got smaller. Crisp bags got emptier. An outdoor campaign for the one thing that stayed the same size.

**48 s**, 3D clay street in three.js, a waltz that loses its band as the posters shrink

[Watch](examples/DidntShrink/DidntShrink.mp4) &nbsp; [Open the project](examples/DidntShrink)

### Stick to Tractors

<a href="examples/StickToTractors/StickToTractors.mp4"><img src="previews/StickToTractors.webp" alt="A tractor turns into a supercar on a red poster" width="100%"></a>

How a tractor maker ended up building supercars, after an argument that everyone tells differently.

**44 s**, 1960s Italian screen print, every scene change is a circle, spy surf

[Watch](examples/StickToTractors/StickToTractors.mp4) &nbsp; [Open the project](examples/StickToTractors)

## Install it

```
git clone https://github.com/Chocax/OneTakeStudioClaudeSkill.git
cp -r OneTakeStudioClaudeSkill/skills/* ~/.claude/skills/
```

That is for Claude Code. In the Claude app, download the two zips from the [latest release](https://github.com/Chocax/OneTakeStudioClaudeSkill/releases/latest) and add them from your skills settings.

| Skill | What it does |
| --- | --- |
| `one-take-studio` | The method: identity sheet, script, one-take rules, frame checks |
| `video-efectos-sonido` | The sound: effect library and mixing. The first one needs it |

The instructions are written in Spanish. Claude follows them in whatever language you speak.

## Make yours

> Use OneTakeStudio to make a 40 second launch film for my app. Here is the repo and the logo.

> Make a vertical one for a bakery. It should feel like a hand-drawn flipbook, with a piano.

> Tell the story of how this company started, 1970s paperback style.

## Render an example

You need Node 22 and FFmpeg.

```
cd OneTakeStudioClaudeSkill/examples/HoldTheVowel
npx hyperframes preview
npx hyperframes render --output film.mp4
```

## Credits

- `video-efectos-sonido` comes from [motion-graphics](https://github.com/Barty-Bart/motion-graphics) by Bart, with a method by [Vox](https://x.com/Voxyz_ai/status/2109358372873183564).
- Rendered with [HyperFrames](https://github.com/heygen-com/hyperframes) and [GSAP](https://gsap.com). Part of the art direction method is inspired by [Cinetic](https://github.com/Leonxlnx/cinetic).
- These films are unofficial. No brand made, paid for or approved them. The Angular logo belongs to the Angular team and is used under CC BY 4.0.
- Sources, fonts and licences are in each film's folder. Sound effects: [licences](skills/video-efectos-sonido/LICENSES.md).

## Licence

[MIT](LICENSE) for what was made here. Other people's work keeps its own terms: see [THIRD_PARTY.md](THIRD_PARTY.md).

Made by [Chocax](https://github.com/Chocax) with Claude.
