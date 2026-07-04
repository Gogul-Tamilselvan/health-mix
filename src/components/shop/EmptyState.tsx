import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function EmptyState({
  icon,
  title,
  description,
  cta,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
  cta?: { label: string; to: string };
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
      {icon ? <div className="mb-4 text-primary">{icon}</div> : null}
      <h2 className="font-display text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      {cta ? (
        <Link
          to={cta.to}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-earth"
        >
          {cta.label}
        </Link>
      ) : null}
    </div>
  );
}