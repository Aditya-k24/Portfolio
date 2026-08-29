import { NextRequest, NextResponse } from "next/server";

// resume.kulkarniaditya.com -> serves /resume.pdf directly at the root
// so the subdomain opens straight into the PDF instead of the portfolio site.
export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";

  if (hostname.startsWith("resume.") && request.nextUrl.pathname === "/") {
    return NextResponse.rewrite(new URL("/resume.pdf", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
