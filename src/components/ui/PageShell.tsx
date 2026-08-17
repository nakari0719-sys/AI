import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return <div className="min-h-screen bg-canvas text-ink">{children}</div>;
}
