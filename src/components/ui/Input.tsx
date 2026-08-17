import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function Input({ label, id, className = "", ...props }: InputProps) {
  const inputId = id ?? label;

  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-sm font-medium text-body-strong">{label}</span>
      <input
        id={inputId}
        className={`h-11 w-full rounded-md border border-hairline bg-canvas px-4 text-base text-ink outline-none transition placeholder:text-muted-soft focus:border-primary focus:ring-4 focus:ring-primary/15 ${className}`}
        {...props}
      />
    </label>
  );
}
