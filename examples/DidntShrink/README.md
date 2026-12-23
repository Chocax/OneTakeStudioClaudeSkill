# The Only Thing That Didn't Shrink

A 48 second film that presents an outdoor advertising idea for a family car, set in a clay street.

**The idea:** families are paying the same for less. Unsigned posters get smaller every week, until one shows up at full size: "Our boot didn't."

- 1920x1080, 30 fps, 3D in three.js (MIT). Every model is built in code (`src/film.src.js`), with no downloaded assets.
- Type: Bricolage Grotesque (SIL Open Font License).
- Sound: an original waltz, written in `score.py`. The band shrinks along with the posters.

## Render

```
npm install && npm run build
python3 score.py assets/mix.wav
npx hyperframes check
npx hyperframes render --fps 30 --output DidntShrink.mp4
```

Unofficial concept. The car is an invented model.
