import type { ReactElement } from "react";
import { ClaudeLogo } from "./assistant-ui/elements/ClaudeLogo.js";
import { OpenAILogo } from "./assistant-ui/elements/OpenAILogo.js";
import antigravityLogo from "./assets/antigravity.svg" with { type: "dataurl" };

type HarnessKind = "codex" | "claude" | "antigravity";

interface HarnessIconProps {
  kind: HarnessKind;
}

/** Decorative brand mark, sized relative to the surrounding text. Give icon-only controls their own accessible name. */
function HarnessIcon({ kind }: HarnessIconProps): ReactElement {
  switch (kind) {
    case "codex":
      return <OpenAILogo size="text" />;
    case "claude":
      return <ClaudeLogo size="text" />;
    case "antigravity":
      return <img src={antigravityLogo} alt="" data-slot="icon" className="size-[1em] shrink-0" />;
  }
}

export { HarnessIcon };
export type { HarnessIconProps, HarnessKind };
