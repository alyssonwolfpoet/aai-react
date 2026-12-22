import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    // Clear the auth token from localStorage
    // We can't directly modify client-side localStorage from server route,
    // but we can redirect and the client will handle it
    const href = window.location as WindowLocation;
    href.assign("/login");
    
    return NextResponse.redirect(new URL("/login", request.url));
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

// Type for window.location to avoid TypeScript errors
type WindowLocation = {
  assign: (href: string) => void;
};