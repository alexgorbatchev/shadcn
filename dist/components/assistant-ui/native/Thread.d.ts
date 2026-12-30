import type { ComponentPropsWithRef, ReactElement, Ref } from "react";
import { MessagePrimitive, ThreadPrimitive, type TextMessagePartComponent, type ToolCallMessagePartComponent } from "@assistant-ui/react";
import { type ComponentType, type PropsWithChildren, type ReactNode } from "react";
export type ThreadGroupPart = MessagePrimitive.GroupedParts.GroupPart;
/**
 * Optional component overrides for the thread. `AssistantMessage` and
 * `Welcome` replace whole sections; the remaining slots override how the
 * assistant message renders tool calls and part groups. Tool UIs registered
 * by name (toolkit `render`, `useAssistantDataUI`) take precedence over
 * `ToolFallback`. When `TaskGroup` is set, tool calls that carry a nested
 * conversation and have no registered UI render through it instead of the
 * tool group; without it they render like any other tool call.
 */
export type ThreadComponents = {
    UserText?: TextMessagePartComponent | undefined;
    /** Replaces the Markdown text of a reply. Render `MarkdownText` with `components` to change single elements. */
    AssistantText?: TextMessagePartComponent | undefined;
    ComposerActions?: ComponentType | undefined;
    AssistantMessage?: ComponentType | undefined;
    Welcome?: ComponentType | undefined;
    ToolFallback?: ToolCallMessagePartComponent | undefined;
    ToolGroup?: ComponentType<PropsWithChildren<{
        group: ThreadGroupPart;
    }>> | undefined;
    ReasoningGroup?: ComponentType<PropsWithChildren<{
        group: ThreadGroupPart;
    }>> | undefined;
    TaskGroup?: ComponentType<{
        group: ThreadGroupPart;
    }> | undefined;
};
export type ThreadProps = {
    /** Native viewport behavior and ref, including scroll restoration. */
    viewportProps?: Omit<ComponentPropsWithRef<typeof ThreadPrimitive.Viewport>, "children" | "render"> | undefined;
    /** Ref to the thread composer's native input. */
    composerInputRef?: Ref<HTMLTextAreaElement> | undefined;
    components?: ThreadComponents | undefined;
    /** Content above the message box, such as what the next message is about. */
    composerHeader?: ReactNode;
    autoFocus?: boolean | undefined;
    /** Place the composer at the bottom even before the first message. */
    emptyComposerPosition?: "center" | "bottom" | undefined;
};
export declare function Thread({ components, autoFocus, emptyComposerPosition, viewportProps, composerInputRef, composerHeader, }: ThreadProps): ReactElement;
