import { NextResponse } from "next/server";

export async function POST() { const response = NextResponse.json({ data: { signedOut: true } }); response.cookies.set("synemaze_session", "", { httpOnly: true, path: "/", maxAge: 0 }); return response; }
