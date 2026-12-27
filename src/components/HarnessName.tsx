import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";
import { HarnessIcon, type HarnessKind } from "./HarnessIcon.js";
import { Text, type TextSize, type TextWeight } from "./Text.js";

const NAMES: Record<HarnessKind, string> = {
  codex: "Codex",
  claude: "Claude",
  antigravity: "Antigravity",
};

// Descenders are fine. Capitals, digits, ascenders and dotted letters need the taller reference box.
const X_HEIGHT_LABEL = /^[acegmnopqrsuvwxyz]+(?:[ '-]+[acegmnopqrsuvwxyz]+)*$/;

interface HarnessNameProps extends IDensityProps {
  kind: HarnessKind;
  size?: TextSize;
  weight?: TextWeight;
  /** Plain English labels without tall glyphs center the mark on x-height. Other labels use cap height. */
  children?: ReactNode;
}

/** The harness name and decorative brand mark share the library's text scale. */
function HarnessName({ kind, size, weight, children, density }: HarnessNameProps): ReactElement {
  const label = children ?? NAMES[kind];
  const useXHeight = typeof label === "string" && X_HEIGHT_LABEL.test(label.trim());

  return (
    <Text
      render={<span />}
      size={size}
      weight={weight}
      density={density}
      iconLine="text"
      startEnhancer={
        <span className="w-[1em]">
          {/* Keep the full line box. The zero-size inline box sits on its alphabetic baseline. */}
          <span
            className={cn(
              "relative inline-block size-0 align-baseline [&>*]:absolute [&>*]:start-0 [&>*]:translate-y-1/2",
              useXHeight ? "[&>*]:bottom-[0.5ex]" : "[&>*]:bottom-[0.5cap]",
            )}
          >
            <HarnessIcon kind={kind} />
          </span>
        </span>
      }
    >
      {label}
    </Text>
  );
}

export { HarnessName };
export type { HarnessNameProps };
