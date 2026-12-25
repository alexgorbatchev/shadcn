import type { ReactElement } from "react";
import { CopyButton } from "../../../src/components/CopyButton";

interface ICodeBlockProps {
  label: string;
  code: string;
}

export function CodeBlock({ label, code }: ICodeBlockProps): ReactElement {
  return (
    <div className="snippet" data-scroll="none">
      <div>
        <span>{label}</span>
        <CopyButton size="icon" hitArea="large" variant="ghost" label={`Copy ${label}`} value={code} />
      </div>
      <pre tabIndex={0} role="region" aria-label={`${label} code`}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
