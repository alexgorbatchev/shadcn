import type { JSX } from "react";
interface ITriggerChevronProps {
    /** Where the chevron points while its panel is closed: `end` turns down when open, `down` turns up. */
    closed?: "end" | "down";
}
/** Shows whether the enclosing `group/trigger` button's panel is open, from that button's `aria-expanded`. */
export declare function TriggerChevron({ closed }: ITriggerChevronProps): JSX.Element;
export {};
