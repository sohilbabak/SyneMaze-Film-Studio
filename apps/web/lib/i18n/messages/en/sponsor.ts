// Workspace Sponsor Lab messages: measured overlay geometry and the research boundary.
export const sponsor = {
  eyebrow: "Sponsor evidence",
  title: "Sponsor Lab",
  body: "Overlay geometry is computed from the logo placements on timeline revision 7, so anyone can reproduce it. Research metrics without a validated method read Not measured.",

  figureCaption: (width: number, height: number, seconds: number) =>
    `Logo overlay on the closing shot · ${width} × ${height} frame · ${seconds} s film`,
  safeTag: "Safe area · 5%",
  logoTag: (width: number, height: number) => `Logo · ${width} × ${height}`,
  onScreen: "On screen",
  interval: (from: string, to: string) => `${from} to ${to}`,

  measuredTitle: "Measured geometry",
  reproducible: (version: string) => `Reproducible · ${version}`,
  metrics: {
    exposure: {
      label: "Exposure time",
      detail: "Sum of the overlay intervals",
    },
    share: { label: "Share of the film", detail: "Exposure time over runtime" },
    area: {
      label: "Average frame area",
      detail: "Overlay area over frame area",
    },
    distance: {
      label: "Distance from centre",
      detail: "0 is the centre, 1 is a corner",
    },
    appearances: { label: "Appearances", detail: "Separate overlay intervals" },
    violations: {
      label: "Safe-area violations",
      detail: "Placements outside the 5% margin",
    },
  },
  seconds: (value: string) => `${value} s`,
  percent: (value: string) => `${value}%`,

  brandTitle: "Brand kit",
  // Follows the brand kit's description, which the component shows in English (demo content).
  brandMeta: (version: number) => `· version ${version}`,

  notMeasuredTitle: "Not measured",
  notMeasuredBody:
    "No validated method or evidence is configured for these, so the product does not report them.",
  notMeasured: "Not measured",
  research: [
    "Audience attention",
    "Sentiment",
    "Sales lift and ROI",
    "Contextual brand safety",
    "Computer-vision visibility",
  ],

  inputs: "Formula inputs as JSON",
};
