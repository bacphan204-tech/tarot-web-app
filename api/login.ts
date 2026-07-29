import {
  createAuthCookie,
  createSessionToken,
  getAuthConfig,
  isSafeNextPath,
} from "../lib/auth.js";

interface LoginBody {
  username?: unknown;
  password?: unknown;
  remember?: unknown;
  next?: unknown;
}

function json(
  body: Record<string, unknown>,
  init?: ResponseInit,
): Response {
  return Response.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=UTF-8",
      ...(init?.headers ?? {}),
    },
  });
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      return json(
        { ok: false, message: "Phương thức không được hỗ trợ." },
        {
          status: 405,
          headers: {
            Allow: "POST",
          },
        },
      );
    }

    const auth = getAuthConfig();

    if (!auth) {
      return json(
        {
          ok: false,
          message:
            "Website chưa được cấu hình thông tin đăng nhập.",
        },
        { status: 503 },
      );
    }

    let body: LoginBody;

    try {
      body = (await request.json()) as LoginBody;
    } catch {
      return json(
        { ok: false, message: "Dữ liệu đăng nhập không hợp lệ." },
        { status: 400 },
      );
    }

    const username =
      typeof body.username === "string" ? body.username : "";
    const password =
      typeof body.password === "string" ? body.password : "";
    const remember = body.remember === true;
    const nextPath = isSafeNextPath(body.next)
      ? body.next
      : "/";

    if (
      username !== auth.username ||
      password !== auth.password
    ) {
      await new Promise((resolve) =>
        setTimeout(resolve, 450),
      );

      return json(
        {
          ok: false,
          message: "Tên đăng nhập hoặc mật khẩu chưa đúng.",
        },
        { status: 401 },
      );
    }

    const token = await createSessionToken(
      auth.username,
      auth.password,
    );

    return json(
      {
        ok: true,
        next: nextPath,
      },
      {
        status: 200,
        headers: {
          "Set-Cookie": createAuthCookie(token, remember),
        },
      },
    );
  },
};
