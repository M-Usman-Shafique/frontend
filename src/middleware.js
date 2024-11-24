import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req) {
  const tokenObj = req.cookies.get("token");
  const token = tokenObj?.value;

  // console.log("Token:", token);

  let user;
  if (token) {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    try {
      const { payload } = await jwtVerify(token, secret);
      user = payload;
    } catch (error) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  const isAdmin = user?.role === "ADMIN";

  if (
    (req.nextUrl.pathname === "/login" ||
      req.nextUrl.pathname === "/register") &&
    token
  ) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (req.nextUrl.pathname === "/dashboard" && !token) {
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
