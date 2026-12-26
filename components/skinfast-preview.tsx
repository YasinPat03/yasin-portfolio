"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import Pause from "vadivam-react/pause";
import Play from "vadivam-react/play";

type SkinfastPreviewProps = { poster: string; video: string };

export function SkinfastPreview({ poster, video }: SkinfastPreviewProps) {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => videoRef.current?.play().catch(() => {});
  const pause = () => videoRef.current?.pause();

  return (
    <div
      className="shot shot-wide"
      onPointerEnter={(e) => e.pointerType === "mouse" && !reduceMotion && play()}
      onPointerLeave={(e) => e.pointerType === "mouse" && pause()}
    >
      <Image
        src={poster}
        alt="SkinFast’s home page: a search bar above lists of the best trade ups, skins below their usual price and skins that are rising"
        fill
        sizes="(min-width: 1160px) 1096px, 100vw"
      />
      <video
        ref={videoRef}
        src={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        data-playing={playing}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="shot-control" onClick={playing ? pause : play}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
        {playing ? "Pause demo" : "Play demo"}
      </button>
    </div>
  );
}
