"use client";

import { useCallback } from "react";
import Particles from "react-particles";
import type { Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";

export default function ParticlesBG() {
  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      className="pointer-events-none absolute inset-0 -z-10"
      init={init}
      options={{
        background: { color: "#0b0f1a" },
        fullScreen: { enable: false },
        fpsLimit: 60,
        detectRetina: true,
        particles: {
          number: { value: 60, density: { enable: true, area: 800 } },
          color: { value: "#7dd3fc" },
          links: { enable: true, color: "#7dd3fc", distance: 140, opacity: 0.35, width: 1 },
          move: { enable: true, speed: 1.2, outModes: { default: "bounce" } },
          opacity: { value: 0.4 },
          size: { value: { min: 1, max: 3 } },
        },
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, onClick: { enable: true, mode: "push" } },
          modes: { repulse: { distance: 120, duration: 0.4 }, push: { quantity: 2 } },
        },
      }}
    />
  );
}
