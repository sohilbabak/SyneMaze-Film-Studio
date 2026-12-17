import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";

export async function GET() { const user = await currentUser(); return user ? NextResponse.json({ data: { user: { id: user.id, name: user.name, role: user.role } } }) : NextResponse.json({ error: { code: "UNAUTHENTICATED", message: "Sign in required" } }, { status: 401 }); }
