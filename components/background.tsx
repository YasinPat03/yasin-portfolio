"use client";

import Grainient from "@/components/grainient/Grainient";
import { useLooks } from "@/lib/use-looks";

// ReFace's own silk gradient, with the range narrowed so text stays readable
// anywhere on the page.
const SILK = {
  light: {
    colors: ["#b9bcc3", "#d5d7dc", "#f4f4f5", "#dfe2e6", "#c3cbcc"],
    angle: 40,
    silk: 0.55,
  },
  dark: {
    colors: ["#191b1f", "#26282d", "#333b45", "#3b4754", "#2f4447"],
    angle: 55,
    silk: 0.35,
  },
};

export function Background() {
  const looks = useLooks();
  const active = !looks.original;
  const silk = active && looks.dark ? SILK.dark : SILK.light;
  return (
    <div className="silk" aria-hidden="true">
      {!(active && looks.read) && (
        <Grainient
          {...silk}
          flow={0.8}
          speed={0.6}
          scale={0.8}
          grainAmount={0.05}
          grainAnimated={false}
          stir={0.7}
          clickSwirl={false}
          intro={false}
          dpr={1}
        />
      )}
    </div>
  );
}
