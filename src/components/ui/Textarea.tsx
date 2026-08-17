import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export function Textarea({ label, id, className = "", ...props }: TextareaProps) {
  const inputId = id ?? label ?? "textarea";

  return (
    <label className="block" htmlFor={inputId}>
      {label ? <span className="mb-2 block text-sm font-medium text-body-strong">{label}</span> : null}
      <textarea
        id={inputId}
        className={`min-h-28 w-full resize-none rounded-md border border-hairline bg-canvas px-4 py-3 text-base leading-7 text-ink outline-none transition placeholder:text-muted-soft focus:border-primary focus:ring-4 focus:ring-primary/15 ${className}`}
        {...props}
      />
    </label>
  );
}
