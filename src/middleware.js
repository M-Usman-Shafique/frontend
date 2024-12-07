export async function middleware(req, res) {
  const tokenCookies = req.cookies.get("token")?.value;
  //   console.log("tokenCookies:", tokenCookies);

  const cookieHeader = req.headers.get("cookie");
  const tokenRaw = cookieHeader?.match(/token=([^;]+)/);
  const tokenHeader = tokenRaw ? tokenRaw[1] : null;
  //   console.log("tokenHeader:", tokenHeader);

  let token;

  if (tokenCookies === tokenHeader) {
    // console.log("same...");
    token = tokenCookies || tokenHeader || null;
    //   } else console.log("different...");
  }

  console.log("token:", token);
  console.log("request test:", req);
}
