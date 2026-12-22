"use client";

import { useRef, useState } from "react";
import { Download, Search } from "lucide-react";
import { DonorCard } from "@/components/search/donor-card";
import { Field, FormError, inputClass } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { API_URL } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/blood";
import { downloadDonorsPdf } from "@/lib/donors-pdf";
import { DISTRICTS, getUpazilas } from "@/lib/locations";
import type { Donor, Paginated } from "@/lib/types";

const PAGE_SIZE = 12;
type Filters = { bloodGroup: string; district: string; upazila: string };

/** Nothing is loaded until the visitor presses Search. */
export function DonorSearch() {
  const [filters, setFilters] = useState<Filters>({ bloodGroup: "", district: "", upazila: "" });
  const [searched, setSearched] = useState<Filters | null>(null);
  const [result, setResult] = useState<Paginated<Donor> | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [exporting, setExporting] = useState(false);
  const latest = useRef(0);

  async function load(criteria: Filters, page: number) {
    const ticket = ++latest.current; // ignore answers that arrive after a newer search
    setBusy(true);
    setError("");
    const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    for (const [key, value] of Object.entries(criteria)) if (value) query.set(key, value);
    try {
      const res = await fetch(`${API_URL}/api/donors/search?${query}`);
      const body = await res.json().catch(() => null);
      if (ticket !== latest.current) return;
      if (!res.ok) throw new Error(body?.message ?? "Search failed");
      setResult(body);
      setSearched(criteria);
    } catch (err) {
      if (ticket !== latest.current) return;
      setError(err instanceof Error ? err.message : "Search failed");
    } finally {
      if (ticket === latest.current) setBusy(false);
    }
  }

  async function onDownload() {
    if (!searched) return;
    setExporting(true);
    setError("");
    try {
      await downloadDonorsPdf(searched);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the PDF");
    } finally {
      setExporting(false);
    }
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!filters.bloodGroup && !filters.district) {
      setError("Choose a blood group or a district to search.");
      return;
    }
    load(filters, 1);
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <Field label="Blood group">
          <select
            value={filters.bloodGroup}
            onChange={(e) => setFilters({ ...filters, bloodGroup: e.target.value })}
            className={inputClass}
          >
            <option value="">Any</option>
            {BLOOD_GROUPS.map((group) => (
              <option key={group}>{group}</option>
            ))}
          </select>
        </Field>
        <Field label="District">
          <select
            value={filters.district}
            onChange={(e) => setFilters({ ...filters, district: e.target.value, upazila: "" })}
            className={inputClass}
          >
            <option value="">Any</option>
            {DISTRICTS.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
        <Field label="Upazila">
          <select
            value={filters.upazila}
            onChange={(e) => setFilters({ ...filters, upazila: e.target.value })}
            disabled={!filters.district}
            className={inputClass}
          >
            <option value="">Any</option>
            {getUpazilas(filters.district).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
        <Button type="submit" size="xl" disabled={busy}>
          <Search aria-hidden /> {busy ? "Searching…" : "Search"}
        </Button>
      </form>

      <div className="mt-6" aria-live="polite">
        <FormError message={error} />

        {result && searched && result.items.length === 0 && (
          <p className="rounded-xl border bg-card py-12 text-center text-muted-foreground">
            No donors match this search yet. Try a nearby district or another blood group.
          </p>
        )}

        {result && searched && result.items.length > 0 && (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {result.total} donor{result.total === 1 ? "" : "s"} found
              </p>
              <Button variant="outline" size="lg" onClick={onDownload} disabled={exporting}>
                <Download aria-hidden /> {exporting ? "Preparing PDF…" : "Download PDF"}
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {result.items.map((donor) => (
                <DonorCard key={donor.id} donor={donor} />
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Page {result.page} of {result.pages}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="lg" disabled={busy || result.page <= 1} onClick={() => load(searched, result.page - 1)}>
                  Previous
                </Button>
                <Button variant="outline" size="lg" disabled={busy || result.page >= result.pages} onClick={() => load(searched, result.page + 1)}>
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
