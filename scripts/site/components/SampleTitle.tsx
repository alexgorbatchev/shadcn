import type { ReactElement } from "react";
import { ArrowUpRightIcon } from "lucide-react";

export function SampleTitle({ path, children }: { path: string; children: string }): ReactElement {
  return (
    <h3>
      <a href={`components/${path}/`}>
        {children} <ArrowUpRightIcon aria-hidden />
      </a>
    </h3>
  );
}
