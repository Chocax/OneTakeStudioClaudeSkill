# Hold the Vowel

A 60 second film about an original typeface concept for Colombia's national football team.

**The idea:** in Colombia a goal is not announced, it is held. So consonants are square and never change, and vowels are round and stretch for as long as they are shouted.

- 1920x1080, 30 fps. The letters are drawn in code (`film.js`); there is no font file behind them.
- Captions: Familjen Grotesk (SIL Open Font License).
- Sound: an original cumbia written in `score.py`. Trombones play the shout: short hits for the 29 calls, one long slide for the vowel.
- Hear the real call: [the goal on YouTube](https://www.youtube.com/watch?v=TJcCeITWBG4). The recording is not included here.

## Render

```
python3 score.py assets/mix.wav
npx hyperframes check
npx hyperframes render --fps 30 --output HoldTheVowel.mp4
```

Source for the 29 shouts: [Semana, on the radio calls of Rincón's goal against Germany in 1990](https://www.semana.com/deportes/articulo/como-alemanes-colombianos-y-argentinos-cantaron-el-gol-de-rincon/202250/).

Unofficial concept, not affiliated with any federation, team or brand. The shirts carry four players from Colombia's 1990 World Cup squad, as a tribute.
