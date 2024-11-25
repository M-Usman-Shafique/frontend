import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req) {
  const token = req.cookies.get("token")?.value;

  console.log("All cookies in middleware:", req.cookies);
  console.log("Request headers:", req.headers);
  console.log("Token from middleware:", token);

  let isAdmin = false;
  let isCustomer = false;

  if (token) {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    try {
      const { payload } = await jwtVerify(token, secret);

      isAdmin = payload?.role === "ADMIN";
      isCustomer = payload?.role === "CUSTOMER";
    } catch (error) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  if (
    (req.nextUrl.pathname === "/login" ||
      req.nextUrl.pathname === "/register") &&
    (isAdmin || isCustomer)
  ) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (req.nextUrl.pathname === "/dashboard" && !(isAdmin || isCustomer)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (req.nextUrl.pathname === "/addProduct" && !isAdmin) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (
    (req.nextUrl.pathname === "/cart" ||
      req.nextUrl.pathname === "/favorites") &&
    isAdmin
  ) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login/:path*",
    "/register/:path*",
    "/addProduct/:path*",
    "/dashboard/:path*",
    "/cart/:path*",
    "/favorites/:path*",
  ],
};
