import type { ReactElement } from "react";

export function SubmissionResult({
  label,
  value,
  format = "code",
}: {
  label: string;
  value: string;
  format?: "code" | "text";
}): ReactElement {
  // Native reset replaces the contents of an output. Keep React's structured markup outside it.
  const Value = format === "code" ? "code" : "span";
  return (
    <div className="min-w-0 text-sm text-muted-foreground">
      {value && <span className="block font-medium text-foreground">{label}</span>}
      <Value
        dir={format === "code" ? "ltr" : "auto"}
        className={format === "code" ? "block wrap-anywhere text-start" : "block wrap-anywhere whitespace-pre-wrap"}
      >
        <output aria-label={label}>{value}</output>
      </Value>
    </div>
  );
}
