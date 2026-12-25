import type { ReactElement } from "react";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { ScrollBar } from "../../../src/components/ScrollArea";
import { CopyButton } from "../../../src/components/CopyButton";

interface ICodeBlockProps {
  label: string;
  code: string;
}

export function CodeBlock({ label, code }: ICodeBlockProps): ReactElement {
  return (
    <div className="snippet" data-scroll="none">
      <div className="snippet-header">
        <span>{label}</span>
        <CopyButton size="icon" hitArea="large" label={`Copy ${label}`} value={code} />
      </div>
      <ScrollArea.Root className="relative">
        <ScrollArea.Viewport render={<pre />} role="region" aria-label={`${label} code`} tabIndex={0}>
          <code>{code}</code>
        </ScrollArea.Viewport>
        <ScrollBar orientation="horizontal" />
      </ScrollArea.Root>
    </div>
  );
}
