import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible.js";
type MessageGroupProps = ComponentProps<"div"> & IDensityProps;
declare function MessageGroup({ density, className, ...props }: MessageGroupProps): ReactElement;
type MessageProps = ComponentProps<"div"> & IDensityProps & {
    align?: "start" | "end";
};
declare function Message({ density, className, align, style, ...props }: MessageProps): ReactElement;
type MessageAvatarProps = ComponentProps<"div"> & IDensityProps;
declare function MessageAvatar({ density, className, ...props }: MessageAvatarProps): ReactElement;
type MessageContentProps = ComponentProps<"div"> & IDensityProps;
declare function MessageContent({ density, className, ...props }: MessageContentProps): ReactElement;
type MessageHeaderProps = ComponentProps<"div"> & IDensityProps;
declare function MessageHeader({ density, className, ...props }: MessageHeaderProps): ReactElement;
type MessageFooterProps = ComponentProps<"div"> & IDensityProps;
declare function MessageFooter({ density, className, ...props }: MessageFooterProps): ReactElement;
type MessageThreadProps = ComponentProps<typeof Collapsible> & IDensityProps;
/**
 * The replies under a message, collapsed to one summary line such as "3 replies · last: your agent, 2 min ago" until
 * the reader expands them. Controlled through `open` and `onOpenChange`, or uncontrolled through `defaultOpen`.
 */
declare function MessageThread({ density, className, ...props }: MessageThreadProps): ReactElement;
type MessageThreadSummaryProps = ComponentProps<typeof CollapsibleTrigger> & IDensityProps;
/** The summary line that expands or collapses a thread's replies; it reports its state through `aria-expanded`. */
declare function MessageThreadSummary({ density, className, children, ...props }: MessageThreadSummaryProps): ReactElement;
type MessageThreadRepliesProps = ComponentProps<typeof CollapsibleContent> & IDensityProps;
/** The replies a thread summary expands. */
declare function MessageThreadReplies({ density, className, ...props }: MessageThreadRepliesProps): ReactElement;
export { MessageGroup, Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader, MessageThread, MessageThreadSummary, MessageThreadReplies, };
