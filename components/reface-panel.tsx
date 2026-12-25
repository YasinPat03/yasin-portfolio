"use client";

import Check from "vadivam-react/check";
import { getLooks, setLooks, toggleLook, type Look } from "@/lib/looks";
import { useLooks } from "@/lib/use-looks";

const CHANGES: { look: Look; prompt: string; result: string }[] = [
  {
    look: "dark",
    prompt: "Make it dark",
    result: "Swapped the silver for graphite.",
  },
  {
    look: "stickers",
    prompt: "Add way more stickers",
    result: "Stuck more on. You can drag them around.",
  },
  {
    look: "read",
    prompt: "Just let me read",
    result: "Cleared the stickers and silk, and made the text bigger.",
  },
];

/** A small working stand-in for the ReFace side panel, aimed at this page. */
export function RefacePanel() {
  const looks = useLooks();
  const face = looks.original
    ? "blots-wink"
    : looks.stickers
      ? "blots-yippee"
      : looks.read
        ? "blots-nom"
        : looks.dark
          ? "blots-snooze"
          : "blots-wink";

  return (
    <section className="panel" aria-labelledby="panel-title">
      <div className="panel-head">
        <span className="wordmark" role="img" aria-label="ReFace" />
        {/* eslint-disable-next-line @next/next/no-img-element -- small animated SVG */}
        <img key={face} className="panel-face" src={`/stickers/${face}.svg`} alt="" width={52} height={52} />
      </div>

      <h2 id="panel-title" className="panel-title">
        Change this page
      </h2>

      <ul className="panel-changes">
        {CHANGES.map(({ look, prompt, result }) => {
          const on = looks[look];
          return (
            <li key={look}>
              <button
                type="button"
                className="change"
                aria-pressed={on}
                onClick={() => setLooks(toggleLook(getLooks(), look))}
              >
                <span className="change-box" aria-hidden="true">
                  {on && <Check size={14} strokeWidth={3} />}
                </span>
                <span>
                  {prompt}
                  {on && <span className="change-result">{result}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <fieldset className="segmented">
        <legend className="sr-only">Compare</legend>
        {[true, false].map((original) => (
          <label key={String(original)}>
            <input
              type="radio"
              name="compare"
              checked={looks.original === original}
              onChange={() => setLooks({ ...getLooks(), original })}
            />
            <span>{original ? "Original" : "Modified"}</span>
          </label>
        ))}
      </fieldset>

      <p className="panel-note">
        These three are written in advance. The real extension takes any
        sentence, on any site.
      </p>
    </section>
  );
}
