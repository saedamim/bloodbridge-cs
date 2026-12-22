"use client";

import { useState } from "react";
import { UsersTable } from "@/components/users/users-table";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/shared/form-field";
import { useApi } from "@/hooks/use-api";
import type { Paginated, UserRecord } from "@/lib/types";

const PAGE_SIZE = 8;

/** Admin-only: every account, filterable by status and paginated. */
export function UsersList({ currentUserId }: { currentUserId: string }) {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE), ...(status && { status }) });
  const { data, error, loading, reload } = useApi<Paginated<UserRecord>>(`/api/users?${query}`);

  return (
    <div>
      <label className="mb-4 flex max-w-xs items-center gap-3 text-sm font-medium">
        Status
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className={`${inputClass} capitalize`}
        >
          <option value="">All</option>
          <option value="active">active</option>
          <option value="blocked">blocked</option>
        </select>
      </label>

      {error && <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      {loading && !data && <p className="py-10 text-center text-muted-foreground">Loading users…</p>}
      {data && data.items.length === 0 && (
        <p className="rounded-xl border bg-card py-12 text-center text-muted-foreground">
          {status ? `No ${status} users.` : "No users yet."}
        </p>
      )}
      {data && data.items.length > 0 && (
        <>
          <UsersTable items={data.items} currentUserId={currentUserId} onChanged={reload} />
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Page {data.page} of {data.pages} · {data.total} user{data.total === 1 ? "" : "s"}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="lg" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
              <Button variant="outline" size="lg" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
