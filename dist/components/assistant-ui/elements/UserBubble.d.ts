import type { ComponentProps, JSX } from "react";
import { Bubble } from "../../Bubble.js";
type UserBubbleProps = Omit<ComponentProps<typeof Bubble>, "variant" | "align" | "fullWidth">;
/** The reader's own message, in every conversation component. It sits at the end of a column. */
export declare function UserBubble({ children, ...props }: UserBubbleProps): JSX.Element;
export {};
