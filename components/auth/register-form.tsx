"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field, FormError, inputClass } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { BLOOD_GROUPS } from "@/lib/blood";
import { DISTRICTS, getUpazilas } from "@/lib/locations";

export function RegisterForm() {
  const router = useRouter();
  const [district, setDistrict] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password"));
    if (password !== form.get("confirm_password")) {
      setError("The two passwords do not match");
      return;
    }

    setBusy(true);
    try {
      const upload = await fetch("/api/upload-avatar", { method: "POST", body: form });
      const uploaded = await upload.json();
      if (!upload.ok) throw new Error(uploaded.message);

      const { error: signUpError } = await authClient.signUp.email({
        name: String(form.get("name")).trim(),
        email: String(form.get("email")).trim(),
        password,
        image: uploaded.url,
        bloodGroup: String(form.get("bloodGroup")),
        district: String(form.get("district")),
        upazila: String(form.get("upazila")),
      });
      if (signUpError) throw new Error(signUpError.message);

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Name" className="sm:col-span-2">
        <input name="name" required autoComplete="name" className={inputClass} />
      </Field>
      <Field label="Email" className="sm:col-span-2">
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <Field label="Avatar (max 2 MB)" className="sm:col-span-2">
        <input
          name="image"
          type="file"
          accept="image/*"
          required
          className={`${inputClass} py-2 file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-sm file:font-medium file:text-secondary-foreground`}
        />
      </Field>
      <Field label="Blood group" className="sm:col-span-2">
        <select name="bloodGroup" required defaultValue="" className={inputClass}>
          <option value="" disabled>Select blood group</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
      </Field>
      <Field label="District">
        <select
          name="district"
          required
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>Select district</option>
          {DISTRICTS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Upazila">
        {/* keyed by district so the previous choice is cleared when it changes */}
        <select key={district} name="upazila" required defaultValue="" disabled={!district} className={inputClass}>
          <option value="" disabled>Select upazila</option>
          {getUpazilas(district).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Password">
        <input name="password" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
      </Field>
      <Field label="Confirm password">
        <input name="confirm_password" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
      </Field>
      <div className="grid gap-4 sm:col-span-2">
        <FormError message={error} />
        <Button type="submit" size="xl" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </Button>
      </div>
    </form>
  );
}
