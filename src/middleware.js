import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public/).*)"],
};

export async function middleware(request) {
  const token = request.cookies.get("token")?.value;
  console.log("token:", token);

  const cookieStore = await cookies();
  const jwt = cookieStore.get("token")?.value;
  console.log("JWT:", jwt);

  return NextResponse.next();
}
