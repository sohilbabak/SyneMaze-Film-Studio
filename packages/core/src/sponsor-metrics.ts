export type OverlayPlacement = {
  startSeconds: number; endSeconds: number; x: number; y: number; width: number; height: number;
};
export type SafeArea = { x: number; y: number; width: number; height: number };

export function calculateSponsorGeometry(
  placements: readonly OverlayPlacement[],
  frame: { width: number; height: number },
  durationSeconds: number,
  safeArea: SafeArea,
) {
  if (frame.width <= 0 || frame.height <= 0 || durationSeconds <= 0) throw new Error("Positive frame and duration required");
  const exposureSeconds = placements.reduce((total, item) => total + Math.max(0, item.endSeconds - item.startSeconds), 0);
  const areas = placements.map((item) => (item.width * item.height * 100) / (frame.width * frame.height));
  const distances = placements.map((item) => {
    const centerX = item.x + item.width / 2;
    const centerY = item.y + item.height / 2;
    const maxDistance = Math.hypot(frame.width / 2, frame.height / 2);
    return Math.hypot(centerX - frame.width / 2, centerY - frame.height / 2) / maxDistance;
  });
  const safeAreaViolations = placements.filter((item) =>
    item.x < safeArea.x || item.y < safeArea.y || item.x + item.width > safeArea.x + safeArea.width || item.y + item.height > safeArea.y + safeArea.height,
  ).length;
  return {
    version: "geometry-v1",
    exposureSeconds,
    exposurePercentage: (exposureSeconds * 100) / durationSeconds,
    averageLogoAreaPercentage: average(areas),
    averageNormalizedCenterDistance: average(distances),
    appearances: placements.length,
    safeAreaViolations,
  };
}

function average(values: readonly number[]): number {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}
