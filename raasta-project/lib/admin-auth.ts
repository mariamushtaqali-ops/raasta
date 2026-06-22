import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "raasta_admin";
const SESSION_LIFETIME_SECONDS = 60 * 60 * 8;

function secret() { return process.env.ADMIN_SESSION_SECRET || ""; }
function sign(value: string) { return createHmac("sha256", secret()).update(value).digest("hex"); }

export function passwordIsValid(candidate: string) {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected || !candidate || expected.length !== candidate.length) return false;
  return timingSafeEqual(Buffer.from(candidate), Buffer.from(expected));
}

export function createAdminSession() {
  if (!secret()) throw new Error("ADMIN_SESSION_SECRET is not configured.");
  const expires = String(Date.now() + SESSION_LIFETIME_SECONDS * 1000);
  return `${expires}.${sign(expires)}`;
}

export async function isAdminAuthenticated() {
  if (!secret()) return false;
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = sign(expires);
  if (expected.length !== signature.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export const adminCookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/", maxAge: SESSION_LIFETIME_SECONDS };
