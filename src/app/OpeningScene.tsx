"use client";

import { useCallback, useState } from "react";
import CinematicIntro from "./CinematicIntro";
import Hero from "./Hero";

export default function OpeningScene() {
  const [videoEnabled, setVideoEnabled] = useState(false);
  const finishIntro = useCallback(() => setVideoEnabled(true), []);
  return (
    <>
      <CinematicIntro onComplete={finishIntro} />
      <Hero videoEnabled={videoEnabled} />
    </>
  );
}
