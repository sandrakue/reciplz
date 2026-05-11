import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createHmac } from "crypto";

function signValue(value: string): string {
  const secret = process.env.NEXTAUTH_SECRET || "";
  return createHmac("sha256", secret).update(value).digest("hex");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { password } = body as { password?: string };

  if (!password) {
    return NextResponse.json({ error: "Access denied" }, { status: 401 });
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  const response = await fetch(`${apiUrl}/auth/verify-beta`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Access denied" }, { status: 401 });
  }

  const signature = signValue("beta_granted");

  const cookieStore = await cookies();
  cookieStore.set("beta_access", signature, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return NextResponse.json({ success: true });
}
