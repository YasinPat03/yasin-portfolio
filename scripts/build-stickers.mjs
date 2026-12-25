// Writes the stickers used on the site to public/stickers as plain SVG files,
// so the page ships no sticker JavaScript. Run with: npm run stickers
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderAvatarSvg } from "@winkfold/avatars/core";
import { findSticker, toSvgString } from "trazo-stickers/svg";

const OUT = "public/stickers";

const trazo = [
  "blue-crayon", "bobble-hat", "book-stack", "butterfly", "craft-scissors",
  "crayon-box", "crt-monitor", "game-coin-stack", "game-reward-chest",
  "headphones", "heart-cat", "hot-cocoa", "lightning-bolt", "microphone",
  "paper-plane", "party-popper", "potted-cactus", "school-backpack",
  "sleepy-fox", "strawberry", "sun-burst", "trophy",
];

const winkfold = [
  "blots/nom", "blots/snooze", "blots/wink", "blots/yikes", "blots/yippee",
  "doodles/beaming", "doodles/frowning", "doodles/grimacing",
  "doodles/laughing-tear", "doodles/side-eye",
];

mkdirSync(OUT, { recursive: true });

for (const id of trazo) {
  const sticker = findSticker(id);
  if (!sticker) throw new Error(`Unknown Trazo sticker: ${id}`);
  writeFileSync(`${OUT}/${id}.svg`, toSvgString(sticker, { size: 160 }));
}

for (const avatar of winkfold) {
  const svg = renderAvatarSvg({ avatar, shape: "auto", motion: "auto", size: 160 });
  writeFileSync(`${OUT}/${avatar.replace("/", "-")}.svg`, svg);
}

const license = (pkg) => readFileSync(`node_modules/${pkg}/LICENSE`, "utf8").trim();
writeFileSync(
  `${OUT}/LICENSE.txt`,
  `Trazo stickers (https://trazo.akoder.xyz)\n\n${license("trazo-stickers")}\n\n\n` +
    `Winkfold blots and doodles (https://winkfold.akoder.xyz)\n\n${license("@winkfold/avatars")}\n`,
);
