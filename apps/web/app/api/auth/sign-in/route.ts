import { NextResponse } from "next/server";
import { z } from "zod";
import { createSessionToken, verifyCredentials } from "@/lib/auth";

const schema = z.object({ email: z.string().email(), password: z.string().min(8).max(200) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Enter a valid email and password." } }, { status: 400 });
  const account = verifyCredentials(parsed.data.email, parsed.data.password);
  if (!account) return NextResponse.json({ error: { code: "AUTH_INVALID", message: "The email or password is incorrect." } }, { status: 401 });
  const response = NextResponse.json({ data: { user: { id: account.id, name: account.name, role: account.role } } });
  response.cookies.set("synemaze_session", createSessionToken(account), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 8 * 60 * 60 });
  return response;
}
