// The three changes a visitor can make to this page. Same idea as ReFace: a
// change is kept on the device and replayed before the first paint.

export const LOOKS = ["dark", "stickers", "read"] as const;
export type Look = (typeof LOOKS)[number];
export type LookState = Record<Look, boolean> & { original: boolean };

export const STORAGE_KEY = "looks:v1";

const DEFAULT: LookState = {
  dark: false,
  stickers: false,
  read: false,
  original: false,
};

/** Runs inline at the top of <body>, so a kept change never flashes in late. */
export const replayScript = `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)})||"{}"),d=document.documentElement;if(!s.original)${JSON.stringify(
  LOOKS,
)}.forEach(function(k){if(s[k]===true)d.setAttribute("data-"+k,"")})}catch(e){}`;

let state: LookState | null = null;
const listeners = new Set<() => void>();

function read(): LookState {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return {
      dark: saved.dark === true,
      stickers: saved.stickers === true,
      read: saved.read === true,
      original: saved.original === true,
    };
  } catch {
    return DEFAULT;
  }
}

export const getLooks = () => (state ??= read());
export const getServerLooks = () => DEFAULT;

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function setLooks(next: LookState) {
  state = next;
  for (const look of LOOKS) {
    document.documentElement.toggleAttribute(
      `data-${look}`,
      next[look] && !next.original,
    );
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked: the change still applies until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

/** Reading mode clears the stickers away, so those two switch each other off. */
export function toggleLook(current: LookState, look: Look): LookState {
  const next = { ...current, original: false, [look]: !current[look] };
  if (next[look] && look === "read") next.stickers = false;
  if (next[look] && look === "stickers") next.read = false;
  return next;
}
