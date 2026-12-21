import { headers } from "next/headers";
import { auth } from "@/auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

/** Only allow redirects to pages on this site. */
export function safeNext(value: string | string[] | undefined): string {
  const path = Array.isArray(value) ? value[0] : value;
  return path && path.startsWith("/") && !path.startsWith("//") ? path : "/dashboard";
}
