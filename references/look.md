# Look: decide what the viewer sees before writing any code

"Make it premium" is not a direction. A direction is a sentence someone could draw. Do these three steps in order.

## 1. Look at real launch films first

Open [recent.design/launch-videos](https://recent.design/launch-videos) (or films the user sent, which come first). Pick three that share something with this product: the same object, the same kind of action, or the mood asked for.

- Watch muted. Study the first three seconds separately: what fills the frame at 0 s, when the product is recognizable, when its use is clear.
- Make a contact sheet of the whole film, then a dense one (about 0.15–0.3 s apart) of one opening and one join. Study in the browser. Do not download or reuse the footage.
- Write down what you can measure: share of the frame the subject takes, words on screen at once, seconds between changes, what object survives each cut, when the ground colour changes.

If no browser is available, use the breakdowns below and say so.

## 2. Write the picture brief

One line per beat, in this form: **what fills the frame · what moves, from where to where · words (at most 6 English words or 6 Chinese characters, not counting text inside real UI or on paper) · what carries into the next beat**.

| Vague | Drawable |
|---|---|
| A premium opening | Frame 0 is the flower's centre, pink dots on wine. Pull back until the whole poster fills the screen |
| Show the problem clearly | The crop bar slams down, the strip with the date falls off, "日期没了" drops out of the cut edge |
| Highlight the button | The poster shrinks into a button 60% of the frame wide. Pressing it floods the screen |
| Show it is flexible | One artboard dragged 1:1 → 16:9 → 9:16. The title and flower re-lay out while it moves |

If a line contains premium, clean, modern, smooth or engaging, rewrite it.

## 3. Fix the look in one frame per ground

Look at the opening, the control and the result side by side before polishing. With the kit, a rough 30-frame sheet is as quick as three stills, so judge that. Ask the user only when two directions are both good. Then hold to these defaults unless the brand or the user says otherwise.

- **Scale.** The subject takes at least half the frame's height in every beat. Have one shot where a detail is larger than the frame. A wide button being pressed is 50–65% of the frame wide. If the control is small and round, such as a shutter, make the device or the finger large instead.
- **Words.** At 1920 px wide, statements are 100 px or more, and the biggest word of the film 300 px or more. No captions, chips or annotations below 34 px, except inside real UI.
- **Colour.** Three or four flat colours. Each ground is one of them, filled edge to edge. Change the ground when the story changes state. No pale grey gradient as the default ground.
- **Type.** One heavy grotesk, tight tracking. Chinese must match the Latin weight: check a still, because browsers often fall back to a thin cut (`kit/src/lib/fonts.css` names the heavy one).
- **Subject.** Draw it flat and as vectors, so it holds up when it fills the frame, or use the user's real asset. Flat facets with two to four tones are good for paper, fabric or folded things. Avoid rendered fake 3D, glossy reflections and noise. Spend the most time here: this object decides whether the film looks good.
- **Emptiness.** Fill a weak frame by enlarging or moving what is already there. Do not add labels, page numbers or decorative words.

## Pace

Change something every 0.8–2 s and hold a number or a result about 0.4–0.6 s after it lands. For the final claim, hold one natural reading.

| Length | Beats | Story it can hold |
|---|---|---|
| 6–8 s | 3–4 | One action and its result |
| 12–15 s | 6–8 | Problem, action, result, name |
| 20 s | 8–10 | Two failures or two uses, plus a closing |

## Breakdowns

Observed from contact sheets on 2026-12-31. Percentages are estimates by eye.

| Film | What it does | Take from it |
|---|---|---|
| [Grok Bot](https://recent.design/i/kktpgwe-grok-bot-launch) | A purple face fills the frame, then shrinks to become the avatar in a notification. Each bot has its own ground colour. Later a single thumbs-up reaction fills the shot | See the product first, its use second. The hero turns into a piece of UI. UI is shown one component at a time |
| [Linearity](https://recent.design/i/3qpnwhw-linearity-ai-launch) | "One [prompt box] prompt": the words part and the box grows between them, then becomes the composer. "edit [poster] text" hugs the artwork | Words sit on both sides of the object and move with it (`Flank`) |
| [Fomo](https://recent.design/i/w0hyvbr-fomo-replay-share-cards) | A green line is drawn on black. The camera swings and the line is on a card. Pull back to the card, then to the phone | One line survives macro, object and context |
| [Aave](https://recent.design/i/s09xkvb-aave-app-launch-film) | Flat purples, one giant word per beat, a sticker in front of the word. 11 s | Object in front of a huge word. Colour changes with the word |
| [Pond](https://recent.design/i/cfvf6n4-pond) | Blocks of flat colour slide and resize, and the words live inside them | The blocks are both layout and transition |

The three-step method follows a Xiaohongshu note by 数字Lens on giving AI concrete design references. The storytelling sources are listed in [screenwriting](screenwriting.md).
