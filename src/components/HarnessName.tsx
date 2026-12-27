import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { HarnessIcon, type HarnessKind } from "./HarnessIcon.js";
import { Text, type TextSize, type TextWeight } from "./Text.js";

const NAMES: Record<HarnessKind, string> = {
  codex: "Codex",
  claude: "Claude",
  antigravity: "Antigravity",
};

interface HarnessNameProps extends IDensityProps {
  kind: HarnessKind;
  size?: TextSize;
  weight?: TextWeight;
  children?: ReactNode;
}

/** The harness name and decorative brand mark share the library's text scale. */
function HarnessName({ kind, size, weight, children, density }: HarnessNameProps): ReactElement {
  return (
    <Text
      render={<span />}
      size={size}
      weight={weight}
      density={density}
      iconLine="text"
      startEnhancer={<HarnessIcon kind={kind} />}
    >
      {children ?? NAMES[kind]}
    </Text>
  );
}

export { HarnessName };
export type { HarnessNameProps };
