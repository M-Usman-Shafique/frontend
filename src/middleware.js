export function middleware(req, res) {
  const token = req.cookies.get("token")?.value;
  console.log("Token:", token);
}
