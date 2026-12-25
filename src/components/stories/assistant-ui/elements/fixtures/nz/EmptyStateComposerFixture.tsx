import { useState, type JSX } from "react";
import { EmptyStateComposer } from "../../../../../assistant-ui/elements/EmptyStateComposer.js";
export function EmptyStateComposerFixture(): JSX.Element {
  const [value, setValue] = useState("Inspect source");
  const [sent, setSent] = useState("");
  return (
    <div className="flex w-full flex-col gap-2">
      <EmptyStateComposer
        placeholder="Ask about the workspace"
        value={value}
        onValueChange={setValue}
        onSend={(message) => {
          setSent(message);
          setValue("");
        }}
      />
      <output aria-label="Sent message" className="text-sm break-words empty:hidden">
        {sent && (
          <>
            <span className="text-muted-foreground">Sent message </span>
            <span>{sent}</span>
          </>
        )}
      </output>
    </div>
  );
}
