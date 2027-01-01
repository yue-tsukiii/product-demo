import { Composition } from "remotion";
import { PluckFilm, PLUCK_SECONDS } from "./films/pluck/Film";
import { PileFilm, PILE_SECONDS } from "./films/pile/Film";
import { StarterFilm, STARTER_SECONDS } from "./films/starter/Film";
const base = { width: 1920, height: 1080, fps: 60 };
export const Root = () => (
  <>
    <Composition id="Starter" component={StarterFilm} {...base} durationInFrames={STARTER_SECONDS * 60} />
    <Composition id="Pluck" component={PluckFilm} {...base} durationInFrames={PLUCK_SECONDS * 60} />
    <Composition id="Pile" component={PileFilm} {...base} durationInFrames={Math.round(PILE_SECONDS * 60)} />
  </>
);
