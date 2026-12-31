import { Composition } from "remotion";
import { PluckFilm, PLUCK_SECONDS } from "./films/pluck/Film";
import { ShipiaoFilm, SHIPIAO_SECONDS } from "./films/shipiao/Film";
import { StarterFilm, STARTER_SECONDS } from "./films/starter/Film";
const base = { width: 1920, height: 1080, fps: 60 };
export const Root = () => (
  <>
    <Composition id="Starter" component={StarterFilm} {...base} durationInFrames={STARTER_SECONDS * 60} />
    <Composition id="Pluck" component={PluckFilm} {...base} durationInFrames={PLUCK_SECONDS * 60} />
    <Composition id="Shipiao" component={ShipiaoFilm} {...base} durationInFrames={Math.round(SHIPIAO_SECONDS * 60)} />
  </>
);
