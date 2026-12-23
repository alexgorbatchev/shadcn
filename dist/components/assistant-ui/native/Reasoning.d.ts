import type { ReactElement } from "react";
import { type ComponentProps } from "react";
import { type ReasoningMessagePartComponent, type ReasoningGroupComponent } from "@assistant-ui/react";
import { type ReasoningRootProps } from "../elements/ReasoningRoot.js";
import { ReasoningTrigger } from "../elements/ReasoningTrigger.js";
import { ReasoningContent } from "../elements/ReasoningContent.js";
import { ReasoningText } from "../elements/ReasoningText.js";
import { ReasoningFade } from "../elements/ReasoningFade.js";
export type { ReasoningRootProps } from "../elements/ReasoningRoot.js";
/** `ReasoningRoot` with the thread viewport scroll locked during disclosure animations. */
export declare const ReasoningRoot: import("react").ForwardRefExoticComponent<Omit<ReasoningRootProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
export declare const Reasoning: import("react").NamedExoticComponent<import("@assistant-ui/react").ReasoningMessagePart & {
    readonly status: import("@assistant-ui/react").MessagePartStatus | import("@assistant-ui/react").ToolCallMessagePartStatus;
}> & {
    readonly type: (_props: ComponentProps<ReasoningMessagePartComponent>) => ReactElement;
} & {
    Root: import("react").ForwardRefExoticComponent<Omit<ReasoningRootProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    Trigger: typeof ReasoningTrigger;
    Content: typeof ReasoningContent;
    Text: typeof ReasoningText;
    Fade: typeof ReasoningFade;
};
/**
 * @deprecated This wrapper targets the legacy `components.ReasoningGroup`
 * prop on `<MessagePrimitive.Parts>`. Use `<MessagePrimitive.GroupedParts>`
 * with a `groupBy` returning `"group-reasoning"` and compose `ReasoningRoot`
 * / `ReasoningTrigger` / `ReasoningContent` / `ReasoningText` directly.
 * See `thread.aui.tsx` for an example.
 */
export declare const ReasoningGroup: import("react").MemoExoticComponent<({ children, startIndex, endIndex, }: ComponentProps<ReasoningGroupComponent>) => ReactElement>;
