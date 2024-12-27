import { cookies } from "next/headers";

export async function middleware(req, res) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  console.log("token:", token);

  const jwt = req.cookies.get("token")?.value;
  console.log("jwt:", jwt);

  console.log("Type of token:", typeof token);
  console.log("Type of jwt:", typeof jwt);

  console.log("Equal:", token === jwt);
}
