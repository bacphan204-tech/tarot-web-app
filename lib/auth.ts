export const AUTH_COOKIE_NAME = "tarot_private_session";
export const AUTH_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

declare const process: {
  env: {
    SITE_AUTH_USER?: string;
    SITE_AUTH_PASSWORD?: string;
  };
};

export interface AuthConfig {
  username: string;
  password: string;
}

export function getAuthConfig(): AuthConfig | null {
  const username = process.env.SITE_AUTH_USER;
  const password = process.env.SITE_AUTH_PASSWORD;

  if (!username || !password) {
    return null;
  }

  return { username, password };
}

export async function createSessionToken(
  username: string,
  password: string,
): Promise<string> {
  const source = new TextEncoder().encode(
    `tarot-private-v1\0${username}\0${password}`,
  );
  const digest = await crypto.subtle.digest("SHA-256", source);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function getCookie(
  cookieHeader: string | null,
  name: string,
): string | null {
  if (!cookieHeader) {
    return null;
  }

  const prefix = `${name}=`;

  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();

    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }

  return null;
}

export function createAuthCookie(
  token: string,
  remember: boolean,
): string {
  const maxAge = remember
    ? `; Max-Age=${AUTH_COOKIE_MAX_AGE}`
    : "";

  return [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    maxAge.replace(/^; /u, ""),
  ]
    .filter(Boolean)
    .join("; ");
}

export function createExpiredAuthCookie(): string {
  return [
    `${AUTH_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    "Max-Age=0",
  ].join("; ");
}

export function isSafeNextPath(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\")
  );
}
