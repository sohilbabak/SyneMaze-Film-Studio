import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export type DemoAccount = { id: string; email: string; name: string; role: "creator" | "reviewer" | "admin"; password: string };

export const demoAccounts: readonly DemoAccount[] = [
  { id: "user_creator_demo", email: "creator@synemaze.local", name: "Mira Demir", role: "creator", password: "creator-demo" },
  { id: "user_reviewer_demo", email: "reviewer@synemaze.local", name: "Deniz Aral", role: "reviewer", password: "reviewer-demo" },
  { id: "user_admin_demo", email: "admin@synemaze.local", name: "Studio Admin", role: "admin", password: "admin-demo" },
] as const;

const salt = "synemaze-development-only-salt";
const hashes = new Map(demoAccounts.map((account) => [account.email, scryptSync(account.password, salt, 64)]));

function secret() { return process.env.SESSION_SECRET ?? "local-development-secret-change-before-production"; }
function sign(value: string) { return createHmac("sha256", secret()).update(value).digest("base64url"); }

export function verifyCredentials(email: string, password: string): DemoAccount | null {
  const account = demoAccounts.find((item) => item.email === email);
  const expected = hashes.get(email);
  if (!account || !expected) return null;
  const supplied = scryptSync(password, salt, 64);
  return timingSafeEqual(expected, supplied) ? account : null;
}

export function createSessionToken(account: DemoAccount): string {
  const payload = Buffer.from(JSON.stringify({ id: account.id, exp: Date.now() + 8 * 60 * 60 * 1000 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token: string | undefined): DemoAccount | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || sign(payload) !== signature) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { id: string; exp: number };
    if (parsed.exp < Date.now()) return null;
    return demoAccounts.find((account) => account.id === parsed.id) ?? null;
  } catch { return null; }
}

export async function currentUser() {
  const store = await cookies();
  return readSessionToken(store.get("synemaze_session")?.value);
}
