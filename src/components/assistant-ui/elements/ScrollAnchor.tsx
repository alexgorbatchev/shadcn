import { Button } from "../../Button.js";
import { ScrollAreaContent, ScrollBar } from "../../ScrollArea.js";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { useLayoutEffect, useRef, type ComponentProps, type JSX } from "react";
import { ArrowDownIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { paper } from "./constants.js";
import { UserBubble } from "./UserBubble.js";
export interface IScrollAnchorMessage {
  role: "user" | "assistant";
  text: string;
}
interface IScrollAnchorProps extends Omit<ComponentProps<"div">, "children"> {
  messages: readonly IScrollAnchorMessage[];
  isFollowing: boolean;
  unreadCount: number;
  onFollowingChange: (isFollowing: boolean) => void;
}
export function ScrollAnchor({
  messages,
  isFollowing,
  unreadCount,
  onFollowingChange,
  className,
  ...props
}: IScrollAnchorProps): JSX.Element {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // A frame fires scroll events before resize observations, so a scroll away from the latest message pauses following
  // here before React renders the pause; otherwise a resize in that frame would scroll back and resume following.
  const isFollowingRef = useRef(isFollowing);
  useLayoutEffect(() => {
    isFollowingRef.current = isFollowing;
  }, [isFollowing]);
  useLayoutEffect(() => {
    if (!isFollowing) return;
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;
    const follow = (): void => {
      if (isFollowingRef.current) viewport.scrollTo({ top: viewport.scrollHeight });
    };
    follow();
    const observer = new ResizeObserver(follow);
    observer.observe(content);
    return () => observer.disconnect();
  }, [isFollowing, messages.length]);
  return (
    <ScrollAreaPrimitive.Root
      data-testid="ScrollAnchor"
      data-slot="scroll-anchor"
      className={cn(cn(paper, "relative h-64 w-full max-w-sm overflow-hidden rounded-md"), className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        ref={viewportRef}
        role="log"
        data-slot="scroll-area-viewport"
        aria-label="Conversation messages"
        aria-live="polite"
        aria-relevant="additions text"
        tabIndex={0}
        onScroll={(event) => {
          const viewport = event.currentTarget;
          const isAtLatest = viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight <= 1;
          isFollowingRef.current = isAtLatest;
          if (isAtLatest !== isFollowing) onFollowingChange(isAtLatest);
        }}
        className="h-full p-panel focus-visible:-outline-offset-2"
      >
        <ScrollAreaContent ref={contentRef} className="flex flex-col gap-2.5" style={{ minWidth: 0 }}>
          {messages.map((message, index) =>
            message.role === "user" ? (
              <UserBubble key={index}>{message.text}</UserBubble>
            ) : (
              <p key={index} className="max-w-[85%] self-start text-sm leading-relaxed wrap-break-word">
                {message.text}
              </p>
            ),
          )}
        </ScrollAreaContent>
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      {!isFollowing && unreadCount > 0 ? (
        <Button
          type="button"
          size="sm"
          hitArea="large"
          onClick={() => onFollowingChange(true)}
          className="absolute bottom-2 left-1/2 -translate-x-1/2"
        >
          <ArrowDownIcon aria-hidden="true" data-icon="inline-start" />
          {unreadCount} new {unreadCount === 1 ? "message" : "messages"}
        </Button>
      ) : null}
    </ScrollAreaPrimitive.Root>
  );
}
