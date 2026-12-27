import type { ReactElement } from "react";
type HarnessKind = "codex" | "claude" | "antigravity";
interface HarnessIconProps {
    kind: HarnessKind;
}
/** Decorative brand mark, sized relative to the surrounding text. Give icon-only controls their own accessible name. */
declare function HarnessIcon({ kind }: HarnessIconProps): ReactElement;
export { HarnessIcon };
export type { HarnessIconProps, HarnessKind };
