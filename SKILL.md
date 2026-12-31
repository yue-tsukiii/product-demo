---
name: product-demo
description: Plan, create or critique product demo videos (产品演示、发布短片、脚本分镜、动效审片) from an app, recording, screenshots or repo. Use for feature reveals, product reels, launch films and before-and-after walkthroughs.
---

# Product Demo

A finished film must pass two tests: a viewer can retell what changed, and any frame looks designed. Most weak results fail the second because the look was left as adjectives. For a new film, work in this order.

1. **Story.** Find the task, the obstacle and the visible proof ([screenwriting](references/screenwriting.md)).
2. **Look.** Study three real launch films and write a drawable picture brief ([look](references/look.md)). This brief is the plan. Do not also write the separate plans that older references describe. Do not skip this or replace it with a list of adjectives.
3. **Build.** Start from the Remotion [kit](references/kit.md): copy its short starter film. Render a rough sheet of the whole film early and judge the composition there before polishing motion. Do not draw films with Pillow or matplotlib: text, curves and motion come out rough.
4. **Check.** Inspect every join on close-spaced frames, then the whole film muted ([review passes](references/critique.md)).

[Look](references/look.md) wins wherever another reference disagrees about style, for example on lighting, reflections or texture. The user's brand and requests win over all of them.

Reject your own cut if two beats in a row share a composition, if the subject is a small card on an empty ground, if things pop in and then hold still, or if a scene ends and the next starts from nothing.

For a complex film, [story, visual and direction systems](references/film-systems.md) has further depth. In the picture brief keep one row per beat, linking a viewer question to visible product evidence, layout, camera, movement and a sound cue or intentional silence. Test a key interaction and its result before committing to the full render. For a focused revision, revisit only the affected decisions.

Follow the requested scope. For critique, identify where the viewer loses the action and propose a concrete cut. For a storyboard, stop at the shot plan. For a finished video, continue through rendering and review.

For critique alone, start with [review passes](references/critique.md). After writing the story, define a [visual system](references/visual-systems.md) across opening, action and result. See [Pluck Reflow](examples/pluck-reflow/guide.md) and [拾票](examples/shipiao/guide.md) for films built this way. Use [art direction](references/art-direction.md) before laying out the keyframes and [motion](references/motion.md) when setting timing. Apply [export review](references/critique.md) before delivery. [Folio](examples/folio/guide.md), [Field Notes](examples/field-notes.md) and the first [Pluck](examples/pluck/EDIT.md) are earlier studies. Use them for story and shot notes, not as the visual standard.

## Write the story before styling

Inspect the supplied material. Use [screenwriting](references/screenwriting.md) to identify who is trying to do what, why now, what gets in the way or inspires them, and how success will be visible in use. Choose the opening according to what viewers already know. Keep the working premise internal unless a script or explanation is requested. For a revision preserve the existing story unless it causes the problem.

List up to three candidate changes in the form “someone does X to Y and gets Z”. Prefer a change visible without sound that matters to the audience and can be shown accurately. Choose one for a short clip unless the brief requires more. Keep the same recognizable object across the cut, such as the filename, selected filter, chart or document title.

Use authorized footage or a safe demo environment with sample data. A marketing URL may only prove positioning. A still proves only the visible state. If the result is missing, animate a guided detail of the available screen, ask for the missing state when essential, or label an explicitly requested concept mockup. Never invent successful actions, customer metrics or timing claims. Keep private data out of captures and editable exports.

## Choose how to tell it

For launch films, narrative edits, sound design or critiques of slide-like pacing, translate the premise into shots with [story and shot direction](references/story.md) before styling the frames.

- **Interaction** when one action is compelling. Establish the object, bring attention to the control, keep the camera steady during the click, reveal the changed region and let the result settle.
- **Comparison** when the improvement is subtle. Align the same content and crop in both states. Change one property at a time. Prefer a sequential swap on narrow screens. Use parallel panels when the differences remain legible.
- **Brand sequence** when the brief calls for a launch film. Carry one product-specific motif from the opening into a working control and then into the output. If the motif obscures the action, remove it during the interaction.
- **Reel** when introducing a body of work. Connect varied scenes through one recurring gesture, object or material. Leave a quiet shot for any interaction that must be understood.

For an unspecified social demo start around 15–20 seconds, using the aspect ratio that best fits the content. Use the user's language for copy. Match the product's typography and palette. Give each shot one leading cue. Avoid moving the cursor, camera and headline in competition. Cut redundant captions before shrinking UI text.

## Build and check

Write a compact shot list with time range, source, viewer question, action, observable change and the reason for the next shot. Check three stills at likely viewing size before expensive work — the initial state, decisive action and result. Fix framing first.

Use the project's existing renderer if it has one. Otherwise start from the bundled Remotion [kit](references/kit.md). For plain recordings use an available editor such as FFmpeg. Keep content, crop and timing editable separately. Use deterministic timing, wait for fonts and assets, and align pointer contact with the actual state change. Preserve the user's requested audio. Default to silent playback when audio is unspecified.

Watch the rendered output muted at normal speed. Apply the story check in [review passes](references/critique.md) before polishing motion. Check the frames around contact and cuts for jumps, clipped text, stale states, duplicate cursors and flashes. At phone width, can a viewer identify what changed and where? Hold the result long enough to read once. If delivering multiple ratios, reframe around the action for each. Fix failures and recheck. Only report checks actually performed.

Deliver the requested media with editable sources and a short note identifying simulated or time-compressed sequences. If rendering is unavailable, supply the most complete feasible source and exact remaining step. Distinguish previews from verified exports.
