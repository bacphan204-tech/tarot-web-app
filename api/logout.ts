import {
  createExpiredAuthCookie,
} from "../lib/auth.js";

export default {
  fetch(request: Request): Response {
    return new Response(null, {
      status: 303,
      headers: {
        "Cache-Control": "no-store",
        Location: new URL("/login.html", request.url).toString(),
        "Set-Cookie": createExpiredAuthCookie(),
      },
    });
  },
};
