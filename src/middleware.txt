import { cookies } from "next/headers";

export async function middleware(req, res) {
  const jwt = req.cookies.get("token")?.value;
  console.log("jwt:", jwt);

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  console.log("token:", token);
}
