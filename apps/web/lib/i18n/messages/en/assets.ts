// Workspace assets messages. Asset names, roles, details and rights come from
// lib/demo-data.ts and are shown as they are.
export const assets = {
  title: "Asset Bible",
  body: "Versioned references keep characters, places, props and brand rules the same from shot to shot.",
  stillsNote:
    "Reference stills are sample photos that stand in for each design: figures seen from behind, places and props.",
  listLabel: "Asset references",
  // What one asset is, keyed by the group names in lib/demo-data.ts.
  kinds: {
    Characters: "Character",
    Locations: "Location",
    Props: "Prop",
    "Brand Kit": "Brand kit",
  },
  inspectorLabel: "Selected asset",
  close: "Close inspector",
  description: "Description",
  rights: "Rights",
  version: "Version",
  versionValue: (version: number) => `Version ${version} · current reference`,
};
