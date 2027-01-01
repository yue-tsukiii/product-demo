# Pluck · Reflow

A fictional layout tool. Every picture and interaction is simulated in code. The story is the same as the first Pluck film: the poster is finished, then it is needed as a square and a vertical. Cropping loses the date and cuts the title. Reflowing keeps both.

| Time | What fills the frame | How it moves | What carries over |
|---|---|---|---|
| 0–2.6 s | The centre of a flower, then the whole poster | One pull back from the centre while the letters rise from below | The poster |
| 2.6–4 s | The poster, with “Poster / done” on either side | It shrinks to 4:5 and the words slide out from behind it | The poster |
| 4–7.9 s | The edge that was cropped off | The strip falls, the camera pushes into the gap, and “Date gone” drops out of it | The damaged poster |
| 7.9–9.6 s | The “Reflow” button | The poster shrinks into the button, its flower becomes the icon, and the press floods the frame | The flower |
| 9.6–12 s | The flower and the loose letters | Letters and date circle the flower, then settle into a square | The artboard |
| 12–16 s | One artboard | Dragged to 1:1, 16:9 and 9:16 while everything on it rearranges | The 9:16 artboard |
| 16–18 s | Two phones | The artboard grows a phone around itself and the second phone slides in | The poster |
| 18–20 s | The flower and “Pluck” | The poster fills the frame and “Flora” rolls into “Pluck” letter by letter. The l stays still | |

Four colours: pink `#FFBFDC`, tomato `#FF4718` (petal shade `#D9270B`), wine `#2C0716` and white. The ground only changes when the story changes state. Cuts and entrances follow the score, one beat every 0.5 s.

To render it, run `npm install` in `kit/`, then

```sh
npx remotion render src/index.ts Pluck out/pluck.mp4
```
