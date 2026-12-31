# Kit

`kit/` is a small Remotion project. Copy it, run `npm install`, copy `src/films/starter/` to `src/films/<name>/` and register it in `src/Root.tsx`.

| Piece | Use |
|---|---|
| `track(t, from, keys)` | One object's position and size through the whole film. The main object should live in one track |
| `seg`, `span`, `mix`, `zoom` | 0→1 progress, in-and-out, blend, and constant-ratio zoom. All in seconds |
| `out`, `inOut`, `leave` | Arrive, travel, exit |
| `<Flank>` | Two words that slide out from behind the object and hug it. Draw before the object |
| `<Drop>` | A word that falls out from under an edge, into the gap something left |
| `<Handles>`, `<Pointer>`, `<Finger>`, `<Phone>` | Selection frame, a desktop pointer that reads at phone size, a finger for touch screens, a flat phone |
| `films/shipiao/Receipt.tsx` | Paper that goes from crumpled to flat, with its print following the folds |
| `useAdvances(word, weight, tracking)` | Real letter widths, so each letter can travel alone and land in place |
| `films/pluck/layout.ts` | A layout as a function of width and height, interpolated between shapes. This is how to show reflow instead of stretching |

## Joins that worked in the samples

- **Becomes.** The cropped poster's rectangle turns into the button, and its flower turns into the button's icon.
- **Falls.** What a crop removes is cloned, clipped and dropped, so the loss is an event.
- **Floods.** The pressed button grows to become the next ground.
- **Rolls.** "Flora" turns into "Pluck" letter by letter. The shared l stays still.
- **Sweeps.** One line crosses the frame and changes the ground and every object it passes.
- **Locks.** The camera locks to a viewfinder, so the scene and the photo of it are the same picture.
- **Folds.** Columns become table rows, then the bars of an icon. Collapse the height first and widen after. Doing both at once looks broken.

## Check

```sh
npx tsc -p . --noEmit
node scripts/sheet.mjs Pluck                      # whole film, 30 frames
node scripts/sheet.mjs Pluck 7.8 9.6 30 join      # one join, close together
npx remotion render src/index.ts Pluck out/film.mp4
```

Look at every join on a close-spaced sheet. An overview misses the usual faults, all of which happened while making the sample: a ground that flashes another colour for a few frames, text visible before its cue, a frame or bezel that vanishes in one frame, letters colliding or leaving the screen as they turn, words showing through a gap between two objects, seams where translucent shadows overlap (put the opacity on the group).
