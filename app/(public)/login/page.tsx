import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { getSession, safeNext } from "@/lib/session";

export const metadata: Metadata = { title: "Login" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const next = safeNext((await searchParams).next);
  if (await getSession()) redirect(next);

  return (
    <AuthShell
      title="Welcome back"
      description="Login to manage your profile and donation requests."
      footer={
        <>
          New here?{" "}
          <Link href="/register" className="font-semibold text-primary hover:underline">Create an account</Link>
        </>
      }
    >
      <LoginForm next={next} />
    </AuthShell>
  );
}
