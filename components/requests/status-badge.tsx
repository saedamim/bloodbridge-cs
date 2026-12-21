import type { RequestStatus } from "@/lib/types";

const styles: Record<RequestStatus, string> = {
  pending: "bg-amber-100 text-amber-900",
  inprogress: "bg-sky-100 text-sky-900",
  done: "bg-emerald-100 text-emerald-900",
  canceled: "bg-stone-200 text-stone-800",
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}
