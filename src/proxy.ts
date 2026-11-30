import { NextResponse, type NextRequest } from "next/server";
import { findSchool } from "@/content/schools";

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (findSchool(slug)) return NextResponse.next();

  // Reject unknown schools before Cache Components starts streaming a 200 response.
  return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
}

export const config = { matcher: "/schools/:school" };
