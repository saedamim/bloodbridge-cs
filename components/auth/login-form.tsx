"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeartHandshake, HeartPulse, ShieldCheck, type LucideIcon } from "lucide-react";
import { Field, FormError, inputClass } from "@/components/shared/form-field";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { clearApiToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { celebrate } from "@/lib/confetti";

type LoginRole = "donor" | "volunteer" | "admin";

const ROLES: { value: LoginRole; label: string; icon: LucideIcon; hint: string }[] = [
  { value: "donor", label: "Donor", icon: HeartPulse, hint: "Donate blood, post requests and manage your profile." },
  { value: "volunteer", label: "Volunteer", icon: HeartHandshake, hint: "Follow every request and update their status." },
  { value: "admin", label: "Admin", icon: ShieldCheck, hint: "Manage users, requests and funds." },
];

const label = (role: string) => ROLES.find((r) => r.value === role)?.label ?? "Donor";

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [role, setRole] = useState<LoginRole>("donor");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const { data, error: signInError } = await authClient.signIn.email({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    if (signInError || !data) {
      const message = signInError?.message ?? "Wrong email or password";
      setError(message);
      toast.error(message);
      setBusy(false);
      return;
    }

    // The role comes from the database, so choosing a tab never grants access;
    // it only checks that the person is logging in where they meant to.
    const actual = (data.user as { role?: string }).role ?? "donor";
    if (actual !== role) {
      await authClient.signOut();
      const message = `This account is ${actual === "admin" ? "an" : "a"} ${label(actual)}. Choose the ${label(actual)} tab to log in.`;
      setError(message);
      toast.error(message);
      setBusy(false);
      return;
    }
    clearApiToken();
    toast.success(`Welcome back, ${data.user.name.split(" ")[0]}!`);
    celebrate();
    router.push(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div
        role="radiogroup"
        aria-label="Login as"
        className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1"
      >
        {ROLES.map(({ value, label: text, icon: Icon }) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={role === value}
            onClick={() => {
              setRole(value);
              setError("");
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none ${
              role === value ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="size-4" aria-hidden /> {text}
          </button>
        ))}
      </div>
      <p className="-mt-1 text-sm text-muted-foreground">{ROLES.find((r) => r.value === role)?.hint}</p>

      <Field label="Email">
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <Field label="Password">
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} />
      </Field>
      <FormError message={error} />
      <Button type="submit" size="xl" disabled={busy}>
        {busy ? "Logging in…" : `Login as ${label(role)}`}
      </Button>
      {role !== "donor" && (
        <p className="text-center text-xs text-muted-foreground">
          {label(role)} accounts are given by an admin. Register as a donor first, then ask an admin to change your role.
        </p>
      )}
    </form>
  );
}
