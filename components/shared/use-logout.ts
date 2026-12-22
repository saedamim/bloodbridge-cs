"use client";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { clearApiToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export function useLogout() {
  const router = useRouter();
  return async () => {
    await authClient.signOut();
    clearApiToken();
    toast.info("You have been logged out.");
    router.push("/");
    router.refresh();
  };
}
