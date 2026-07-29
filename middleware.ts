import { next } from "@vercel/functions";
import {
  AUTH_COOKIE_NAME,
  createSessionToken,
  getAuthConfig,
  getCookie,
} from "./lib/auth.js";

const PUBLIC_PATHS = new Set([
  "/login.html",
  "/api/login",
  "/api/logout",
  "/tarot-favicon.svg",
  "/favicon.svg",
]);

function isPublicPath(pathname: string): boolean {
  return (
    PUBLIC_PATHS.has(pathname) ||
    pathname.startsWith("/.well-known/")
  );
}

export default async function middleware(
  request: Request,
): Promise<Response> {
  const url = new URL(request.url);

  if (isPublicPath(url.pathname)) {
    return next();
  }

  const auth = getAuthConfig();

  if (!auth) {
    return new Response(
      "Website chưa được cấu hình thông tin đăng nhập.",
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "Content-Type": "text/plain; charset=UTF-8",
        },
      },
    );
  }

  const expectedToken = await createSessionToken(
    auth.username,
    auth.password,
  );
  const receivedToken = getCookie(
    request.headers.get("cookie"),
    AUTH_COOKIE_NAME,
  );

  if (receivedToken === expectedToken) {
    return next();
  }

  const loginUrl = new URL("/login.html", request.url);
  loginUrl.searchParams.set(
    "next",
    `${url.pathname}${url.search}`,
  );

  return Response.redirect(loginUrl, 307);
}
