// src/middleware.js
import { jwtVerify } from "jose";

export async function middleware(req, res) {
  console.log(req.cookies);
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
