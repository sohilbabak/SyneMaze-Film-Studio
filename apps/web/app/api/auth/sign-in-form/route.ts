import { NextResponse } from "next/server";
import { createSessionToken, verifyCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = form.get("email");
  const password = form.get("password");
  const account = typeof email === "string" && typeof password === "string" ? verifyCredentials(email, password) : null;
  const destination = new URL(account ? "/studio" : "/sign-in?error=invalid", request.headers.get("origin") ?? request.url);
  const response = NextResponse.redirect(destination, { status: 303 });
  if (account) response.cookies.set("synemaze_session", createSessionToken(account), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 8 * 60 * 60 });
  return response;
}
