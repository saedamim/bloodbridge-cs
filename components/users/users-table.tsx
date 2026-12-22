"use client";

import { useState } from "react";
import { HeartHandshake, MoreVertical, ShieldCheck, UserCheck, UserRound, UserX } from "lucide-react";
import { Avatar } from "@/components/shared/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { api } from "@/lib/api";
import type { UserRecord, UserRole, UserStatus } from "@/lib/types";

const roleStyles: Record<UserRole, string> = {
  admin: "bg-primary/10 text-primary",
  volunteer: "bg-sky-100 text-sky-900",
  donor: "bg-stone-200 text-stone-800",
};

const statusStyles: Record<UserStatus, string> = {
  active: "bg-emerald-100 text-emerald-900",
  blocked: "bg-red-100 text-red-900",
};

type Props = { items: UserRecord[]; currentUserId: string; onChanged: () => void };

export function UsersTable({ items, currentUserId, onChanged }: Props) {
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  async function change(user: UserRecord, part: "status" | "role", value: string) {
    setError("");
    setBusyId(user.id);
    try {
      await api(`/api/users/${user.id}/${part}`, { method: "PATCH", json: { [part]: value } });
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="bg-muted text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              {["User", "Email", "Role", "Status", "Actions"].map((head) => (
                <th key={head} scope="col" className="px-4 py-3 font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((user) => {
              const isSelf = user.id === currentUserId;
              const blocked = user.status === "blocked";
              return (
                <tr key={user.id} className="align-middle">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} image={user.image} />
                      <div>
                        <p className="font-medium">
                          {user.name}
                          {isSelf && <span className="ml-1.5 text-xs font-normal text-muted-foreground">(you)</span>}
                        </p>
                        {user.bloodGroup && (
                          <p className="text-xs text-muted-foreground">
                            <span className="font-semibold text-primary">{user.bloodGroup}</span>
                            {user.district ? ` · ${user.district}` : ""}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 break-all">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${roleStyles[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {isSelf ? (
                      <span className="text-muted-foreground">-</span>
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          disabled={busyId === user.id}
                          aria-label={`Actions for ${user.name}`}
                          className="grid size-8 place-items-center rounded-lg border outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
                        >
                          <MoreVertical className="size-4" aria-hidden />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>Manage user</DropdownMenuLabel>
                          </DropdownMenuGroup>
                          {blocked ? (
                            <DropdownMenuItem onClick={() => change(user, "status", "active")}>
                              <UserCheck aria-hidden /> Unblock
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem variant="destructive" onClick={() => change(user, "status", "blocked")}>
                              <UserX aria-hidden /> Block
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          {user.role !== "volunteer" && (
                            <DropdownMenuItem onClick={() => change(user, "role", "volunteer")}>
                              <HeartHandshake aria-hidden /> Make volunteer
                            </DropdownMenuItem>
                          )}
                          {user.role !== "admin" && (
                            <DropdownMenuItem onClick={() => change(user, "role", "admin")}>
                              <ShieldCheck aria-hidden /> Make admin
                            </DropdownMenuItem>
                          )}
                          {user.role !== "donor" && (
                            <DropdownMenuItem onClick={() => change(user, "role", "donor")}>
                              <UserRound aria-hidden /> Make donor
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
