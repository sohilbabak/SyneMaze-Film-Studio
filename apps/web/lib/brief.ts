export const PROJECT_TYPES = [
  "film",
  "short_drama",
  "branded_content",
  "social_video",
] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];
export type Brief = { text: string; type: ProjectType };
export const BRIEF_MAX = 600;

const KEY = "synemaze.brief";

export function normalizeBrief(text: string, type: string): Brief | null {
  const trimmed = text.trim().slice(0, BRIEF_MAX).trimEnd();
  if (!trimmed) return null;
  const known = PROJECT_TYPES.find((candidate) => candidate === type);
  return { text: trimmed, type: known ?? "branded_content" };
}

// Every storage call sits in a try: sessionStorage is missing on the server and throws in
// private windows or when site data is blocked. A lost brief must never stop the navigation.
export function saveBrief(brief: Brief, storage?: Storage): void {
  try {
    (storage ?? sessionStorage).setItem(KEY, JSON.stringify(brief));
  } catch {}
}

// The stored value is user-writable, so it is validated like fresh input, with one difference
// from the prompt box: a format tile stores a type and no text, so empty text is kept when
// the type is known. Throws on text that is not JSON; both callers sit in a try.
function parseStored(raw: string | null): Brief | null {
  if (raw === null) return null;
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) return null;
  const { text, type } = parsed as Record<string, unknown>;
  if (typeof text !== "string" || typeof type !== "string") return null;
  const known = PROJECT_TYPES.find((candidate) => candidate === type);
  return (
    normalizeBrief(text, type) ?? (known ? { text: "", type: known } : null)
  );
}

export function takeBrief(storage?: Storage): Brief | null {
  try {
    const store = storage ?? sessionStorage;
    const raw = store.getItem(KEY);
    // Removed before it is parsed, so a broken value is cleared too.
    if (raw !== null) store.removeItem(KEY);
    return parseStored(raw);
  } catch {
    return null;
  }
}

// True only when takeBrief would return a brief.
export function hasBrief(storage?: Storage): boolean {
  try {
    return parseStored((storage ?? sessionStorage).getItem(KEY)) !== null;
  } catch {
    return false;
  }
}

// A one-shot flag, not the brief: the wizard sets it when Create project opens the sample
// production, and that Overview takes it, so its note shows once. Never throws.
const CREATED_KEY = "synemaze.created";

export function markCreated(storage?: Storage): void {
  try {
    (storage ?? sessionStorage).setItem(CREATED_KEY, "1");
  } catch {}
}

export function takeCreated(storage?: Storage): boolean {
  try {
    const store = storage ?? sessionStorage;
    if (store.getItem(CREATED_KEY) === null) return false;
    store.removeItem(CREATED_KEY);
    return true;
  } catch {
    return false;
  }
}
