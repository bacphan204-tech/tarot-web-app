import { next } from "@vercel/functions";

/*
 * Vercel Routing Middleware hỗ trợ process.env ở runtime Edge.
 * Khai báo kiểu tối thiểu này giúp trình biên dịch riêng của Vercel
 * nhận diện process mà không cần phụ thuộc vào Node.js runtime.
 */
declare const process: {
  env: {
    SITE_AUTH_USER?: string;
    SITE_AUTH_PASSWORD?: string;
  };
};

const AUTH_REALM = "Tarot Private";

function requireLogin(): Response {
  return new Response(
    "Bạn cần nhập đúng tên đăng nhập và mật khẩu để mở website.",
    {
      status: 401,
      headers: {
        "WWW-Authenticate": `Basic realm="${AUTH_REALM}", charset="UTF-8"`,
        "Cache-Control": "no-store",
        "Content-Type": "text/plain; charset=UTF-8",
      },
    },
  );
}

export default function middleware(
  request: Request,
): Response {
  const expectedUsername = process.env.SITE_AUTH_USER;
  const expectedPassword = process.env.SITE_AUTH_PASSWORD;

  // Nếu thiếu biến môi trường, đóng website để tránh vô tình công khai.
  if (!expectedUsername || !expectedPassword) {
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

  const authorization = request.headers.get("authorization");

  if (!authorization) {
    return requireLogin();
  }

  const [scheme, encodedCredentials] =
    authorization.split(" ");

  if (
    scheme?.toLowerCase() !== "basic" ||
    !encodedCredentials
  ) {
    return requireLogin();
  }

  try {
    const decodedCredentials = atob(encodedCredentials);
    const separatorIndex = decodedCredentials.indexOf(":");

    if (separatorIndex < 0) {
      return requireLogin();
    }

    const username = decodedCredentials.slice(
      0,
      separatorIndex,
    );
    const password = decodedCredentials.slice(
      separatorIndex + 1,
    );

    if (
      username === expectedUsername &&
      password === expectedPassword
    ) {
      return next();
    }
  } catch {
    return requireLogin();
  }

  return requireLogin();
}