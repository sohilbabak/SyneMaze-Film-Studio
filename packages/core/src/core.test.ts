import { describe, expect, it } from "vitest";
import { calculateSponsorGeometry, canAccessProject, idempotencyKey, IllegalTransitionError, transitionGeneration, transitionProject } from "./index";

describe("domain state machines", () => {
  it("accepts legal transitions and rejects illegal transitions", () => {
    expect(transitionGeneration("failed", "queued")).toBe("queued");
    expect(() => transitionGeneration("succeeded", "running")).toThrow(IllegalTransitionError);
    expect(transitionProject("review", "exported")).toBe("exported");
    expect(() => transitionProject("draft", "exported")).toThrow(IllegalTransitionError);
  });
});

describe("authorization", () => {
  const members = [{ userId: "reviewer", role: "reviewer" as const }];
  it("isolates projects by owner and membership", () => {
    expect(canAccessProject({ id: "creator", role: "creator" }, "creator", members)).toBe(true);
    expect(canAccessProject({ id: "reviewer", role: "reviewer" }, "creator", members)).toBe(true);
    expect(canAccessProject({ id: "other", role: "creator" }, "creator", members)).toBe(false);
  });
});

describe("sponsor metrics", () => {
  it("calculates reproducible overlay geometry", () => {
    const result = calculateSponsorGeometry([{ startSeconds: 2, endSeconds: 7, x: 100, y: 100, width: 200, height: 100 }], { width: 1000, height: 500 }, 20, { x: 50, y: 50, width: 900, height: 400 });
    expect(result.exposureSeconds).toBe(5);
    expect(result.exposurePercentage).toBe(25);
    expect(result.averageLogoAreaPercentage).toBe(4);
    expect(result.safeAreaViolations).toBe(0);
  });
});

describe("idempotency", () => {
  it("is stable and input sensitive", () => {
    expect(idempotencyKey(["p", "s", "image"])).toBe(idempotencyKey(["p", "s", "image"]));
    expect(idempotencyKey(["p", "s", "image"])).not.toBe(idempotencyKey(["p", "s", "video"]));
  });
});
