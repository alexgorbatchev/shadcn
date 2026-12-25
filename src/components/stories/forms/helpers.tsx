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
  return (
    <output aria-label={label} className="block min-w-0 text-sm text-muted-foreground">
      {value && (
        <>
          <span className="block font-medium text-foreground">{label}</span>
          {format === "text" ? (
            <span dir="auto" className="block wrap-anywhere whitespace-pre-wrap">
              {value}
            </span>
          ) : (
            <code dir="ltr" className="block wrap-anywhere text-start">
              {value}
            </code>
          )}
        </>
      )}
    </output>
  );
}
