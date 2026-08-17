import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const baseClass =
    "inline-flex h-10 items-center justify-center rounded-md px-5 text-sm font-medium transition focus:outline-none focus:ring-4 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-primary-disabled disabled:text-muted";
  const variantClass =
    variant === "primary"
      ? "bg-primary text-on-primary hover:bg-primary-active"
      : "border border-hairline bg-canvas text-ink hover:border-primary hover:text-primary disabled:border-hairline";

  return (
    <button className={`${baseClass} ${variantClass} ${className}`} type="button" {...props}>
      {children}
    </button>
  );
}
