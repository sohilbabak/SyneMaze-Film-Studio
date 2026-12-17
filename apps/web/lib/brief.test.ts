import { describe, expect, it } from "vitest";
import {
  BRIEF_MAX,
  hasBrief,
  markCreated,
  normalizeBrief,
  saveBrief,
  takeBrief,
  takeCreated,
} from "./brief";

function memoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key) => map.get(key) ?? null,
    key: (index) => [...map.keys()][index] ?? null,
    removeItem: (key) => void map.delete(key),
    setItem: (key, value) => void map.set(key, value),
  };
}

function throwingStorage(): Storage {
  const fail = () => {
    throw new Error("storage blocked");
  };
  return {
    length: 0,
    clear: fail,
    getItem: fail,
    key: fail,
    removeItem: fail,
    setItem: fail,
  };
}

describe("normalizeBrief", () => {
  it("trims the text and keeps a known type", () => {
    expect(normalizeBrief("  a ferry ghost story  ", "film")).toEqual({
      text: "a ferry ghost story",
      type: "film",
    });
  });

  it("returns null for empty or blank text", () => {
    expect(normalizeBrief("", "film")).toBeNull();
    expect(normalizeBrief("   ", "film")).toBeNull();
  });

  it("cuts the text to BRIEF_MAX", () => {
    expect(BRIEF_MAX).toBe(600);
    expect(normalizeBrief("x".repeat(5000), "film")!.text.length).toBe(600);
  });

  it("falls back to branded_content for an unknown type", () => {
    expect(normalizeBrief("a", "nonsense")!.type).toBe("branded_content");
  });
});

describe("brief storage", () => {
  it("never throws when the storage throws", () => {
    const storage = throwingStorage();
    expect(() => saveBrief({ text: "a", type: "film" }, storage)).not.toThrow();
    expect(takeBrief(storage)).toBeNull();
    expect(hasBrief(storage)).toBe(false);
  });

  it("returns the saved brief once, then null", () => {
    const storage = memoryStorage();
    expect(hasBrief(storage)).toBe(false);
    saveBrief({ text: "a ferry ghost story", type: "short_drama" }, storage);
    expect(hasBrief(storage)).toBe(true);
    expect(takeBrief(storage)).toEqual({
      text: "a ferry ghost story",
      type: "short_drama",
    });
    expect(takeBrief(storage)).toBeNull();
    expect(hasBrief(storage)).toBe(false);
  });

  it("returns null for stored text that is not JSON, and clears it", () => {
    const storage = memoryStorage();
    saveBrief({ text: "a", type: "film" }, storage);
    const key = storage.key(0)!;
    storage.setItem(key, "{not json");
    expect(takeBrief(storage)).toBeNull();
    expect(storage.length).toBe(0);
  });

  it("re-validates what it reads, because the storage is user-writable", () => {
    const storage = memoryStorage();
    saveBrief({ text: "a", type: "film" }, storage);
    const key = storage.key(0)!;
    storage.setItem(
      key,
      JSON.stringify({ text: "y".repeat(5000), type: "nonsense" }),
    );
    expect(takeBrief(storage)).toEqual({
      text: "y".repeat(600),
      type: "branded_content",
    });
    storage.setItem(key, JSON.stringify({ text: 42, type: "film" }));
    expect(takeBrief(storage)).toBeNull();
  });

  it("keeps a brief that is a type with no text, as a format tile stores it", () => {
    const storage = memoryStorage();
    saveBrief({ text: "", type: "film" }, storage);
    expect(hasBrief(storage)).toBe(true);
    expect(takeBrief(storage)).toEqual({ text: "", type: "film" });
    expect(takeBrief(storage)).toBeNull();
    expect(hasBrief(storage)).toBe(false);
  });

  it("treats blank stored text as no text, and still needs a known type for it", () => {
    const storage = memoryStorage();
    saveBrief({ text: "a", type: "film" }, storage);
    const key = storage.key(0)!;
    storage.setItem(key, JSON.stringify({ text: "   ", type: "social_video" }));
    expect(takeBrief(storage)).toEqual({ text: "", type: "social_video" });
    storage.setItem(key, JSON.stringify({ text: "", type: "nonsense" }));
    expect(hasBrief(storage)).toBe(false);
    expect(takeBrief(storage)).toBeNull();
  });

  it("hands the created flag out once, and never throws", () => {
    const storage = memoryStorage();
    expect(takeCreated(storage)).toBe(false);
    markCreated(storage);
    expect(takeCreated(storage)).toBe(true);
    expect(takeCreated(storage)).toBe(false);
    expect(() => markCreated(throwingStorage())).not.toThrow();
    expect(takeCreated(throwingStorage())).toBe(false);
  });

  it("says there is no brief when what is stored cannot be taken", () => {
    const storage = memoryStorage();
    saveBrief({ text: "a", type: "film" }, storage);
    const key = storage.key(0)!;
    storage.setItem(key, "{not json");
    expect(hasBrief(storage)).toBe(false);
    storage.setItem(key, JSON.stringify({ text: 42, type: "film" }));
    expect(hasBrief(storage)).toBe(false);
  });
});
