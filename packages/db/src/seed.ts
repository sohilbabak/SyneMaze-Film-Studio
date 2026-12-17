import { mkdir, writeFile } from "node:fs/promises";
import { scryptSync } from "node:crypto";

const salt = "synemaze-development-only-salt";
const accounts = [
  { id: "user_creator_demo", email: "creator@synemaze.local", name: "Mira Demir", role: "creator", passwordHash: scryptSync("creator-demo", salt, 64).toString("hex") },
  { id: "user_reviewer_demo", email: "reviewer@synemaze.local", name: "Deniz Aral", role: "reviewer", passwordHash: scryptSync("reviewer-demo", salt, 64).toString("hex") },
  { id: "user_admin_demo", email: "admin@synemaze.local", name: "Studio Admin", role: "admin", passwordHash: scryptSync("admin-demo", salt, 64).toString("hex") },
];
await mkdir(".data", { recursive: true });
await writeFile(".data/development-accounts.json", JSON.stringify({ salt, accounts }, null, 2), { mode: 0o600 });
console.log("Seeded 3 development accounts into .data/development-accounts.json with scrypt password hashes.");
