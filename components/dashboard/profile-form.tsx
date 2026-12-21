"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import { Avatar } from "@/components/shared/avatar";
import { Field, FormError, inputClass } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { BLOOD_GROUPS } from "@/lib/blood";
import { DISTRICTS, getUpazilas } from "@/lib/locations";

export type ProfileUser = {
  name: string;
  email: string;
  image?: string | null;
  bloodGroup: string;
  district: string;
  upazila: string;
  role: string;
  status: string;
};

export function ProfileForm({ user }: { user: ProfileUser }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [values, setValues] = useState({
    name: user.name,
    bloodGroup: user.bloodGroup,
    district: user.district,
    upazila: user.upazila,
  });
  const [image, setImage] = useState(user.image);

  const set = (key: keyof typeof values, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  function cancel() {
    setValues({ name: user.name, bloodGroup: user.bloodGroup, district: user.district, upazila: user.upazila });
    setError("");
    setEditing(false);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const form = new FormData(event.currentTarget);
      let imageUrl = image;
      const file = form.get("image");
      if (file instanceof File && file.size > 0) {
        const upload = await fetch("/api/upload-avatar", { method: "POST", body: form });
        const uploaded = await upload.json();
        if (!upload.ok) throw new Error(uploaded.message);
        imageUrl = uploaded.url;
      }

      const { error: updateError } = await authClient.updateUser({
        ...values,
        name: values.name.trim(),
        image: imageUrl,
      });
      if (updateError) throw new Error(updateError.message);

      setImage(imageUrl);
      setEditing(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border bg-card p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={values.name} image={image} className="size-16" />
          <div>
            <p className="font-heading text-xl font-semibold">{user.name}</p>
            <p className="text-sm text-muted-foreground capitalize">
              {user.role} · {user.status}
            </p>
          </div>
        </div>
        {!editing && (
          <Button type="button" size="xl" variant="outline" onClick={() => setEditing(true)}>
            <Pencil aria-hidden /> Edit
          </Button>
        )}
      </div>

      <fieldset disabled={!editing || busy} className="mt-8 grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <input value={values.name} onChange={(e) => set("name", e.target.value)} required className={inputClass} />
        </Field>
        <Field label="Email">
          {/* the email can never be changed */}
          <input value={user.email} readOnly disabled className={inputClass} />
        </Field>
        <Field label="Blood group">
          <select value={values.bloodGroup} onChange={(e) => set("bloodGroup", e.target.value)} required className={inputClass}>
            {BLOOD_GROUPS.map((group) => (
              <option key={group}>{group}</option>
            ))}
          </select>
        </Field>
        {editing && (
          <Field label="New avatar (optional, max 2 MB)">
            <input
              name="image"
              type="file"
              accept="image/*"
              className={`${inputClass} py-2 file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-sm file:font-medium file:text-secondary-foreground`}
            />
          </Field>
        )}
        <Field label="District">
          <select
            value={values.district}
            onChange={(e) => setValues((c) => ({ ...c, district: e.target.value, upazila: "" }))}
            required
            className={inputClass}
          >
            {DISTRICTS.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
        <Field label="Upazila">
          <select value={values.upazila} onChange={(e) => set("upazila", e.target.value)} required className={inputClass}>
            <option value="" disabled>Select upazila</option>
            {getUpazilas(values.district).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
      </fieldset>

      {editing && (
        <div className="mt-6 grid gap-4">
          <FormError message={error} />
          <div className="flex flex-wrap gap-3">
            <Button type="submit" size="xl" disabled={busy}>
              {busy ? "Saving…" : "Save"}
            </Button>
            <Button type="button" size="xl" variant="outline" disabled={busy} onClick={cancel}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
