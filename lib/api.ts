import { authClient } from "@/lib/auth-client";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5050";

let cached: { token: string; expires: number } | null = null;

/** Forget the saved token. Call on login and logout so one user never reuses another user's token. */
export function clearApiToken() {
  cached = null;
}

async function getToken(): Promise<string> {
  if (cached && cached.expires > Date.now() + 30_000) return cached.token;
  const { data } = await authClient.token();
  if (!data?.token) throw new Error("Please login first");
  const payload = JSON.parse(atob(data.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
  cached = { token: data.token, expires: payload.exp * 1000 };
  return data.token;
}

/** Calls the Express server with the logged in user's JWT. */
export async function api<T>(path: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const { json, headers, ...rest } = init;
  const send = async () =>
    fetch(`${API_URL}${path}`, {
      ...rest,
      headers: {
        ...(json !== undefined && { "content-type": "application/json" }),
        authorization: `Bearer ${await getToken()}`,
        ...headers,
      },
      body: json !== undefined ? JSON.stringify(json) : rest.body,
    });

  let res = await send();
  if (res.status === 401) {
    cached = null; // the token may have been rotated, try once with a fresh one
    res = await send();
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message ?? "Something went wrong");
  return body as T;
}
