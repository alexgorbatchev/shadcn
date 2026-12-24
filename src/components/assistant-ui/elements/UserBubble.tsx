import type { ComponentProps, JSX } from "react";
import { Bubble, BubbleContent } from "../../Bubble.js";

type UserBubbleProps = Omit<ComponentProps<typeof Bubble>, "variant" | "align" | "fullWidth">;

/** The reader's own message, in every conversation component. It sits at the end of a column. */
export function UserBubble({ children, ...props }: UserBubbleProps): JSX.Element {
  return (
    <Bubble data-testid="UserBubble" variant="secondary" align="end" {...props}>
      <BubbleContent>{children}</BubbleContent>
    </Bubble>
  );
}
