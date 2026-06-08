import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./api/lib/auth";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value;
  const verified = token ? await verifyToken(token) : null;

  // Protect write-mutation verbs (POST, PUT, DELETE) on the API layer
  if (request.nextUrl.pathname.startsWith("/api/blogs")) {
    if (["POST", "PUT", "DELETE"].includes(request.method) && !verified) {
      return NextResponse.json(
        { error: "Access Denied: Missing valid session token" },
        { status: 401 },
      );
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/blogs/:path*"],
};
