export async function middleware(req, res) {
  const token = await req.cookies.get("token")?.value;
  console.log("Token:", token);
}
