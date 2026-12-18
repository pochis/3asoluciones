"use client";

import WebThreads from "@/components/animations/web-threads";

export type HeroBackgroundVariant = "web-threads";

const backgroundComponents = {
  "web-threads": WebThreads,
} satisfies Record<HeroBackgroundVariant, typeof WebThreads>;

export function HeroBackground({ variant = "web-threads" }: { variant?: HeroBackgroundVariant }) {
  const Background = backgroundComponents[variant];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Background
        className="absolute inset-0"
        colors={["#5227FF", "#FF9FFC"]}
        coreColor="#FFFFFF"
        threadCount={6}
        speed={0.2}
        frequency={5}
        spread={0.18}
        taper={1}
        position={0.5}
        pinch={0.5}
        nodes={1}
        angle={0}
        glow={0.02}
        falloff={0.6}
        thickness={1.1}
        brightness={0.6}
        opacity={1}
        depth={0}
        pulses={0}
        mirror
        shimmer={false}
        fade={0}
        grain={0.05}
        intro
        mouseInteraction
        mouseStrength={0.5}
        pulseOnClick
        dpr={1}
      />
    </div>
  );
}
