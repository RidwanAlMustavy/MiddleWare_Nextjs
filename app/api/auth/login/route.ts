import { NextResponse } from "next/server";
import { signToken } from "../../lib/auth";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    // Secure production implementation would verify against database hash matches here
    if (username === "admin" && password === "password123") {
      const token = await signToken({ userId: "guid-user-99", username });

      const response = NextResponse.json(
        { message: "Authentication successful" },
        { status: 200 },
      );

      response.cookies.set("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 2, // 2 Hours
        sameSite: "lax",
      });

      return response;
    }

    return NextResponse.json(
      { error: "Invalid login credentials supplied" },
      { status: 401 },
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid payload processing request" },
      { status: 400 },
    );
  }
}
