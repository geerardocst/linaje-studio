import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") || "";

  // Bloquea únicamente al rastreador de vista previa de Instagram/Meta
  if (
    userAgent.includes("facebookexternalhit") ||
    userAgent.includes("Facebot")
  ) {
    return new NextResponse(null, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};