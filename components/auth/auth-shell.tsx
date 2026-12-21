import { Droplet } from "lucide-react";

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="bg-secondary/60">
      <div className="mx-auto max-w-lg px-4 py-14">
        <div className="rounded-3xl border bg-card p-6 shadow-lg sm:p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Droplet className="size-6" fill="currentColor" aria-hidden />
          </span>
          <h1 className="mt-5 font-heading text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-muted-foreground">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>
      </div>
    </div>
  );
}
