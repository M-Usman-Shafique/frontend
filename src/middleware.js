import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req, res) {
  const tokenObj = req.cookies.get("token");
  const token = tokenObj?.value || null;
  console.log("token:", token);

  let isAdmin = false;
  let isCustomer = false;

  if (token) {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    // try {
    const { payload } = await jwtVerify(token, secret);

    isAdmin = payload?.role === "Admin";
    isCustomer = payload?.role === "Customer";
    // } catch (error) {
    //   return NextResponse.redirect(new URL("/login", req.url));
    // }
  }

  console.log("isAdmin:", isAdmin);
  console.log("isCustomer:", isCustomer);
}
