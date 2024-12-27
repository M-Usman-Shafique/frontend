export async function middleware(req, res) {
  const jwt = req.cookies.get("token")?.value;
  console.log("token:", jwt);
}
