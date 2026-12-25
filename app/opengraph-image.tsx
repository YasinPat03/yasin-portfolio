import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Yasin Patel, computer science student in Montréal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stickers = [
  { name: "bobble-hat", size: 170, left: 60, top: 34, rotate: -14 },
  { name: "crt-monitor", size: 200, left: 700, top: 40, rotate: 6 },
  { name: "blue-crayon", size: 150, left: 930, top: 90, rotate: 14 },
];

export default async function OpengraphImage() {
  const images = await Promise.all(
    stickers.map(async (sticker) => {
      const file = join(process.cwd(), "public/stickers", `${sticker.name}.svg`);
      const svg = await readFile(file, "base64");
      return { ...sticker, src: `data:image/svg+xml;base64,${svg}` };
    }),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "64px 72px",
          background:
            "linear-gradient(50deg, #b9bcc3, #d5d7dc 30%, #f4f4f5 55%, #c3cbcc)",
          color: "#17171b",
        }}
      >
        {images.map(({ name, src, size, left, top, rotate }) => (
          // eslint-disable-next-line jsx-a11y/alt-text -- rendered by Satori, not the browser
          <img
            key={name}
            src={src}
            width={size}
            height={size}
            style={{ position: "absolute", left, top, transform: `rotate(${rotate}deg)` }}
          />
        ))}
        <div style={{ fontSize: 190, letterSpacing: -11, lineHeight: 1 }}>
          Yasin Patel
        </div>
        <div style={{ marginTop: 20, fontSize: 38, color: "#3a3a41" }}>
          Computer science student in Montréal
        </div>
      </div>
    ),
    size,
  );
}
