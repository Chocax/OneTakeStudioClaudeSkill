# Stick to Tractors

A 44 second one-take film about how a tractor maker ended up building supercars.

- 1920x1080, 30 fps. Everything is drawn in code on one canvas (`film.js`), with no stock images.
- Look: 1960s screen-print poster. Every scene change is a circle: a wheel, a clutch, a speech balloon, a sun.
- Type: League Gothic (SIL Open Font License).
- Music and engines: original, synthesised in `score.py`. Extra effects are CC0.

## Render

```
npx hyperframes check
npx hyperframes render --fps 30 --output StickToTractors.mp4
```

To rebuild the sound: `python3 score.py <folder with the CC0 effects> assets`

## What is fact and what is legend

- Facts: Ferruccio Lamborghini started his tractor company in 1948, founded Automobili Lamborghini in 1963, and sold its first production car, the V12 350 GT, from 1964.
- Legend: the slipping clutch, the matching part and Enzo Ferrari's answer. Versions differ, so the film says "the story goes" and "they say".

Sources: [Lamborghini history](https://www.lamborghini.com/en-en/history/milestones), [Audi MediaCenter](https://www.audi-mediacenter.com), [Motor1 on the feud](https://www.motor1.com/features/817109).

Unofficial film, not affiliated with Ferrari or Lamborghini. No logos are used and the cars are original drawings.
