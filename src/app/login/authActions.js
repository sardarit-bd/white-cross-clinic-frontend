"use server";

import { cookies } from "next/headers";
import {
  REFRESH_COOKIE,
  KIND_COOKIE,
  SESSION_MAX_AGE,
} from "@/lib/sessionCookies";

const AUTH_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth`;
const UNREACHABLE = "Unable to reach the server. Please try again.";

async function post(path, body) {
  try {
    const res = await fetch(`${AUTH_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // the rate limiter answers in plain text
    }
    return {
      status: res.status,
      data: json?.data ?? null,
      message: json?.message || text || UNREACHABLE,
    };
  } catch {
    return { status: 0, data: null, message: UNREACHABLE };
  }
}

async function saveSession(kind, refreshToken) {
  const store = await cookies();
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  };
  store.set(REFRESH_COOKIE, refreshToken, options);
  store.set(KIND_COOKIE, kind, options);
}

export async function clearAuthCookie() {
  const store = await cookies();
  store.delete(REFRESH_COOKIE);
  store.delete(KIND_COOKIE);
  store.delete("jwtToken"); // cookie used by the old login
}

export async function loginAction({ email, password }) {
  let kind = "patient";
  let res = await post("/patient/login", { email, password });

  // Not a patient account, so try staff
  if (res.status === 401) {
    kind = "staff";
    res = await post("/staff/login", { email, password });
  }

  if (res.status !== 200 || !res.data?.refreshToken) {
    return { success: false, message: res.message };
  }

  await saveSession(kind, res.data.refreshToken);
  return {
    success: true,
    message: res.message,
    accessToken: res.data.accessToken,
  };
}

export async function refreshSessionAction() {
  const store = await cookies();
  const refreshToken = store.get(REFRESH_COOKIE)?.value;
  const kind = store.get(KIND_COOKIE)?.value;

  if (!refreshToken || (kind !== "patient" && kind !== "staff")) {
    return { success: false, expired: true };
  }

  const res = await post(`/${kind}/refresh`, { refreshToken });

  if (res.status === 200 && res.data?.refreshToken) {
    await saveSession(kind, res.data.refreshToken);
    return { success: true, accessToken: res.data.accessToken };
  }

  // Only end the session when the backend rejects the token
  if (res.status === 401) {
    await clearAuthCookie();
    return { success: false, expired: true };
  }
  return { success: false, expired: false };
}

export async function logoutAction() {
  const store = await cookies();
  const refreshToken = store.get(REFRESH_COOKIE)?.value;
  const kind = store.get(KIND_COOKIE)?.value === "staff" ? "staff" : "patient";

  if (refreshToken) {
    await post(`/${kind}/logout`, { refreshToken });
  }
  await clearAuthCookie();
  return { success: true };
}