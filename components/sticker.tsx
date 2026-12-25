"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type StickerProps = {
  /** File in public/stickers, without the extension. */
  name: string;
  size?: number;
  rotate?: number;
  /** Only there when a visitor asks for more stickers. */
  extra?: boolean;
  className?: string;
};

/** A decorative sticker you can pick up and move around. */
export function Sticker({ name, size = 88, rotate = 0, extra, className }: StickerProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      drag
      dragMomentum={!reduceMotion}
      dragTransition={{ power: 0.12, timeConstant: 120 }}
      whileDrag={{ scale: 1.12, zIndex: 30 }}
      className={cn("sticker", extra && "sticker-extra", className)}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG, nothing to optimise */}
      <img
        src={`/stickers/${name}.svg`}
        alt=""
        width={size}
        height={size}
        draggable={false}
        style={{ rotate: `${rotate}deg` }}
      />
    </motion.span>
  );
}
