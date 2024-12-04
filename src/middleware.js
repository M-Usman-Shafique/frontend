// src/middleware.js
import { jwtVerify } from "jose";
import { parse } from "cookie";

export async function middleware(req, res) {
  if (process.env.NODE_ENV === "production") {
    const cookieHeader = req.headers.get("cookie");
    const cookies = cookieHeader ? parse(cookieHeader) : {};
    console.log("cookies:", cookies);
  }
  const tokenObj = req.cookies.get("token");
  const token = tokenObj?.value || null;
  console.log("token:", token);

  let isAdmin = false;
  let isCustomer = false;

  if (token) {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    isAdmin = payload?.role === "Admin";
    isCustomer = payload?.role === "Customer";
  }

  console.log("isAdmin:", isAdmin);
  console.log("isCustomer:", isCustomer);
}
