import { IconText } from "../../IconText.js";
import { StatusDot } from "../../StatusDot.js";
import { AnalyticsButton } from "../../analytics/AnalyticsButton.js";
import { AnalyticsTextarea } from "../../analytics/AnalyticsTextarea.js";
import type { ComponentPropsWithRef, ReactElement, Ref } from "react";
import { useResolvedPortalContainer } from "../hooks/useResolvedPortalContainer.js";
import { useDensity } from "../../../hooks/useDensity.js";
import { ComposerAddAttachment, ComposerAttachments, UserMessageAttachments } from "./AttachmentPreview.js";
import { File } from "../elements/File.js";
import { getFileHref } from "../utils/fileUtils.js";
import { ThreadFollowupSuggestions } from "./FollowupSuggestionsRow.js";
import { Image } from "../elements/Image.js";
import { MarkdownText } from "../elements/MarkdownText.js";
import { Reasoning, ReasoningRoot } from "./Reasoning.js";
import { ReasoningContent } from "../elements/ReasoningContent.js";
import { ReasoningText } from "../elements/ReasoningText.js";
import { ReasoningTrigger } from "../elements/ReasoningTrigger.js";
import { ToolFallback } from "./ToolFallbackRoot.js";
import { ToolGroupContent, ToolGroupRoot, ToolGroupTrigger } from "./ToolGroup.js";
import { IconSlot } from "../../IconSlot.js";
import { TooltipIconButton } from "../elements/TooltipIconButton.js";
import { UserBubble } from "../elements/UserBubble.js";
import { Button } from "../../Button.js";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../Tooltip.js";
import { Skeleton } from "../../Skeleton.js";
import { cn } from "../../../utils/cn.js";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import {
  ActionBarMorePrimitive,
  ActionBarPrimitive,
  AuiIf,
  type AssistantState,
  BranchPickerPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  groupPartByType,
  MessagePrimitive,
  SuggestionPrimitive,
  ThreadPrimitive,
  type FileMessagePartComponent,
  type ImageMessagePartComponent,
  type TextMessagePartComponent,
  type ToolCallMessagePartComponent,
  useAuiEvent,
  useAuiState,
} from "@assistant-ui/react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  AudioLinesIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CopyIcon,
  DownloadIcon,
  MicIcon,
  MoreHorizontalIcon,
  PencilIcon,
  PhoneIcon,
  RefreshCwIcon,
  SquareIcon,
  PlayIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  XIcon,
} from "lucide-react";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  type ComponentType,
  type FC,
  type PropsWithChildren,
  type ReactNode,
  type RefObject,
} from "react";

type ThreadRootContract = {
  isEmpty: boolean;
  autoFocus: boolean;
  emptyComposerPosition: "center" | "bottom";
  viewportProps?: ThreadProps["viewportProps"];
  composerInputRef?: Ref<HTMLTextAreaElement> | undefined;
  composerHeader?: ReactNode;
};

export type ThreadGroupPart = MessagePrimitive.GroupedParts.GroupPart;
const shouldShowComposerResume = (s: AssistantState) =>
  !!s.thread.canResume && s.composer.type === "thread" && s.composer.isEmpty;
const reasoningDuration = (timing: ThreadGroupPart["timing"]) =>
  timing?.completedAt === undefined ? undefined : Math.round((timing.completedAt - timing.startedAt) / 1000);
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
  ToolGroup?:
    | ComponentType<
        PropsWithChildren<{
          group: ThreadGroupPart;
        }>
      >
    | undefined;
  ReasoningGroup?:
    | ComponentType<
        PropsWithChildren<{
          group: ThreadGroupPart;
        }>
      >
    | undefined;
  TaskGroup?:
    | ComponentType<{
        group: ThreadGroupPart;
      }>
    | undefined;
};
const messageGroupBy = groupPartByType({
  reasoning: ["group-chainOfThought", "group-reasoning"],
  "tool-call": ["group-chainOfThought", "group-tool"],
  "standalone-tool-call": [],
});
type ThreadGroupKey = "group-chainOfThought" | "group-reasoning" | "group-tool" | "group-task";
const TASK_GROUP_PATH: readonly ThreadGroupKey[] = ["group-chainOfThought", "group-task"];
const taskAwareGroupBy = (
  part: Parameters<typeof messageGroupBy>[0],
  context?: Parameters<typeof messageGroupBy>[1],
): readonly ThreadGroupKey[] => {
  const path = messageGroupBy(part, context);
  return part.type === "tool-call" &&
    part.messages !== undefined &&
    path.length > 0 &&
    !context?.toolUIs?.[part.toolName]?.length
    ? TASK_GROUP_PATH
    : path;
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
const EMPTY_COMPONENTS: ThreadComponents = {};
// How long the end of an opening thread must hold still before its position is the reader's own.
const OPENING_SETTLE_MS = 300;
const ThreadComponentsContext = createContext<ThreadComponents>(EMPTY_COMPONENTS);
// Startup exposes a loading placeholder thread; treat it as a new chat so
// the composer mounts centered. Loads after startup keep the docked layout.
const isNewChatView = (s: AssistantState) =>
  s.thread.messages.length === 0 && (!s.thread.isLoading || s.threads.isLoading);
// A switched thread that is still fetching its history: skeleton, not welcome.
const isHistoryLoadingView = (s: AssistantState) =>
  s.thread.messages.length === 0 && s.thread.isLoading && !s.thread.isDisabled && !s.threads.isLoading;
const ThreadHistorySkeleton: FC = () => (
  <div
    data-slot="aui_thread-history-skeleton"
    role="status"
    className="animate-in fade-in fill-mode-both flex flex-col gap-y-6 [animation-delay:150ms] [animation-duration:200ms]"
  >
    <span className="sr-only">Loading conversation</span>
    <Skeleton className="h-3 w-full" />
    <div className="flex flex-col gap-y-2">
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-full" />
    </div>
    <Skeleton className="h-3 w-full" />
    <div className="flex flex-col gap-y-2">
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-full" />
    </div>
  </div>
);
export function Thread({
  components = EMPTY_COMPONENTS,
  autoFocus = true,
  emptyComposerPosition = "center",
  viewportProps,
  composerInputRef,
  composerHeader,
}: ThreadProps): ReactElement {
  const isEmpty = useAuiState(isNewChatView);
  return (
    <ThreadComponentsContext.Provider value={components}>
      <ThreadRoot
        isEmpty={isEmpty}
        autoFocus={autoFocus}
        emptyComposerPosition={emptyComposerPosition}
        viewportProps={viewportProps}
        composerInputRef={composerInputRef}
        composerHeader={composerHeader}
      />
    </ThreadComponentsContext.Provider>
  );
}
const ThreadRoot: FC<ThreadRootContract> = ({
  isEmpty,
  autoFocus,
  emptyComposerPosition,
  viewportProps,
  composerInputRef,
  composerHeader,
}) => {
  const { Welcome = ThreadWelcome } = useContext(ThreadComponentsContext);
  const isCentered = isEmpty && emptyComposerPosition === "center";
  const isTouch = useDensity() === "touch";
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const mergedViewportRef = useMergedRefs(viewportRef, viewportProps?.ref);
  const stopOpeningRef = useRef<() => void>(() => undefined);
  useAuiEvent("thread.runStart", () => stopOpeningRef.current());
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    const footer = footerRef.current;
    if (!viewport || !content || !footer) return;

    let previousEnd = 0;
    let previousFooterHeight: number | undefined;
    let previousHeight = 0;
    // Off-screen messages take an estimated height until they render, so the end moves while a saved thread opens.
    // Follow it until the layout settles, the reader takes over, or a reply starts and anchors its own turn.
    let isOpening = !isEmpty && viewportProps?.scrollToBottomOnInitialize !== false;
    let settled: ReturnType<typeof setTimeout> | undefined;
    const stopOpening = () => {
      isOpening = false;
      clearTimeout(settled);
    };
    stopOpeningRef.current = stopOpening;
    const measure = () => {
      // A shallow panel can fit the reply and a single-row composer together.
      const short = viewport.clientHeight <= 160;
      viewport.toggleAttribute("data-short-viewport", short);
      const footerHeight = footer.offsetHeight;
      // Keep room for a 44px touch target and its focus ring on both sides.
      const isDocked = viewport.clientHeight - footerHeight >= (isEmpty ? 0 : 52);
      viewport.toggleAttribute("data-composer-docked", isDocked);
      viewport.style.setProperty("--thread-footer-inset", isDocked ? `${footerHeight}px` : "0px");
      // The composer can cover the end of the reply when it grows in a short panel, or when the panel shrinks, as it does
      // above an on-screen keyboard. Keep the end in view only if the reader was already there; the browser may have
      // scrolled further down by now to reveal the focused input.
      const end = viewport.scrollHeight - viewport.clientHeight;
      const composerGrew = short && previousFooterHeight !== undefined && footerHeight !== previousFooterHeight;
      const panelShrank = viewport.clientHeight < previousHeight;
      if (
        (composerGrew || panelShrank) &&
        !isEmpty &&
        viewportProps?.autoScroll !== false &&
        viewport.scrollTop >= previousEnd - 1
      ) {
        viewport.scrollTop = end;
      }
      if (isOpening && end !== previousEnd) {
        viewport.scrollTop = end;
        clearTimeout(settled);
        settled = setTimeout(stopOpening, OPENING_SETTLE_MS);
      }
      previousEnd = end;
      previousFooterHeight = footerHeight;
      previousHeight = viewport.clientHeight;
    };

    const revealFocus = () => {
      const focused = content.ownerDocument.activeElement;
      if (!focused || !content.contains(focused) || !focused.matches(":focus-visible")) return;
      const inFooter = footer.contains(focused);
      const docked = viewport.hasAttribute("data-composer-docked");
      const viewportRect = viewport.getBoundingClientRect();
      const top = viewportRect.top + 4;
      const bottom = (docked && !inFooter ? footer.getBoundingClientRect().top : viewportRect.bottom) - 4;
      const shell = inFooter && !docked ? focused.closest('[data-slot="aui_composer-shell"]') : null;
      const target = (
        shell && shell.getBoundingClientRect().height <= bottom - top ? shell : focused
      ).getBoundingClientRect();
      if (target.top < top || target.bottom > bottom) {
        viewport.scrollBy({
          top: target.top < top ? target.top - top : target.bottom - bottom,
          behavior: "instant",
        });
      }
    };

    let trackFocus = false;
    let frame = 0;
    const onFocus = () => {
      trackFocus = true;
      cancelAnimationFrame(frame);
      // Let native focus scrolling finish before correcting for the docked composer.
      frame = requestAnimationFrame(revealFocus);
    };
    const onScrollGesture = () => {
      stopOpening();
      trackFocus = false;
      cancelAnimationFrame(frame);
    };
    measure();
    const observer = new ResizeObserver(() => {
      measure();
      // A disclosure can still be expanding when focus moves to the next action.
      if (trackFocus) revealFocus();
    });
    observer.observe(viewport);
    observer.observe(content);
    observer.observe(footer);
    // Disclosure scroll locks restore the viewport styles once scrolling is possible again.
    const viewportStyles = new MutationObserver(() => {
      if (trackFocus) revealFocus();
    });
    viewportStyles.observe(viewport, { attributes: true, attributeFilter: ["style"] });
    content.addEventListener("focusin", onFocus);
    viewport.addEventListener("wheel", onScrollGesture, { passive: true });
    viewport.addEventListener("pointerdown", onScrollGesture);
    viewport.addEventListener("keydown", stopOpening);
    return () => {
      stopOpening();
      cancelAnimationFrame(frame);
      observer.disconnect();
      viewportStyles.disconnect();
      content.removeEventListener("focusin", onFocus);
      viewport.removeEventListener("wheel", onScrollGesture);
      viewport.removeEventListener("pointerdown", onScrollGesture);
      viewport.removeEventListener("keydown", stopOpening);
    };
  }, [isEmpty, viewportProps?.autoScroll, viewportProps?.scrollToBottomOnInitialize]);

  return (
    <ThreadPrimitive.Root
      render={
        <div
          className={cn(
            "aui-root aui-thread-root bg-background @container relative isolate flex h-full min-h-0 flex-col",
            "[--thread-max-width:704px] [--composer-radius:var(--radius-md)] [--composer-padding:6px]",
          )}
        />
      }
    >
      <ThreadPrimitive.Viewport
        turnAnchor="top"
        {...viewportProps}
        ref={mergedViewportRef}
        data-slot="aui_thread-viewport"
        render={
          <div className="peer/thread-viewport group/thread-viewport relative flex min-h-0 flex-1 flex-col overflow-auto outline-none scroll-pt-4 scroll-fade-y [--scroll-fade-size:2px] [--scroll-fade-reveal:1rem] focus-visible:mask-none [scroll-padding-bottom:calc(var(--thread-footer-inset,0px)+4px)]" />
        }
      >
        <div
          ref={contentRef}
          className={cn(
            "mx-auto flex min-h-full w-full max-w-(--thread-max-width) flex-none flex-col px-1 pt-4 group-data-short-viewport/thread-viewport:pt-2",
            // With the 8px each message adds, a phone keeps the text 12px from the edge of the screen, as a panel does.
            // A phone zoomed out in the browser is over 500px wide, so only a tablet's width gets more.
            isTouch ? "pt-2 @2xl:px-4" : "@min-[264px]:px-3 @sm:px-4",
            isCentered && "justify-center",
          )}
        >
          <AuiIf condition={isNewChatView}>
            <Welcome />
          </AuiIf>
          <AuiIf condition={isHistoryLoadingView}>
            <ThreadHistorySkeleton />
          </AuiIf>

          <ThreadLoadEarlier />

          <div
            data-slot="aui_message-group"
            className="mb-3 flex flex-col gap-y-turn pb-1 group-data-short-viewport/thread-viewport:mb-0 group-data-short-viewport/thread-viewport:gap-y-2 empty:hidden"
          >
            <ThreadPrimitive.Messages>{() => <ThreadMessage />}</ThreadPrimitive.Messages>
          </div>

          <div aria-hidden="true" className={cn(!isCentered && "flex-1")} />
          <ThreadPrimitive.ViewportFooter
            ref={footerRef}
            render={
              <div
                className={cn(
                  "aui-thread-viewport-footer bg-background relative bottom-0 z-10 flex shrink-0 flex-col gap-4 overflow-visible py-1 pb-4 group-data-composer-docked/thread-viewport:sticky group-data-short-viewport/thread-viewport:pb-2 md:pb-6",
                  isTouch && "gap-2 pb-2",
                  !isCentered && "rounded-t-(--composer-radius)",
                )}
              />
            }
          >
            <ThreadFollowupSuggestions />
            <div
              className={cn(
                "grid grid-cols-[minmax(0,1fr)] items-end",
                // Align the composer with the reply. Reserve space for the jump action only while it is visible.
                !isEmpty && "mx-2 gap-1 has-[>button:enabled]:grid-cols-[minmax(0,1fr)_44px]",
              )}
            >
              <Composer autoFocus={autoFocus} header={composerHeader} inputRef={composerInputRef} />
              {!isEmpty && <ThreadScrollToBottom />}
            </div>
            <AuiIf condition={(s) => isNewChatView(s) && s.composer.isEmpty}>
              <ThreadSuggestions />
            </AuiIf>
          </ThreadPrimitive.ViewportFooter>
        </div>
      </ThreadPrimitive.Viewport>
      {/* The composer paints over the viewport's own edge, so a layer above both draws it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden outline-1 -outline-offset-1 outline-muted-foreground peer-focus-visible/thread-viewport:block"
      />
    </ThreadPrimitive.Root>
  );
};
const ThreadMessage: FC = () => {
  const { AssistantMessage: AssistantMessageComponent = AssistantMessage } = useContext(ThreadComponentsContext);
  const role = useAuiState((s) => s.message.role);
  const isEditing = useAuiState((s) => s.message.composer.isEditing);
  const isSpoken = useAuiState((s) => s.message.metadata.modality === "voice");
  if (isEditing) return <EditComposer />;
  if (isSpoken) return <SpokenMessage />;
  if (role === "user") return <UserMessage />;
  return <AssistantMessageComponent />;
};
type VoiceRunPosition = "single" | "start" | "middle" | "end";
const useVoiceRunPosition = (): VoiceRunPosition =>
  useAuiState((s) => {
    const before = s.thread.messages[s.message.index - 1]?.metadata.modality === "voice";
    const after = s.thread.messages[s.message.index + 1]?.metadata.modality === "voice";
    if (before) return after ? "middle" : "end";
    return after ? "start" : "single";
  });
const SpokenText: TextMessagePartComponent = ({ text }) => <p className="aui-spoken-message-text m-0">{text}</p>;
const SpokenMessage: FC = () => {
  const role = useAuiState((s) => s.message.role);
  const position = useVoiceRunPosition();
  const isSpeaking = useAuiState((s) => s.message.role === "assistant" && s.message.status?.type === "running");
  const opensExchange = position === "start" || position === "single";
  return (
    <MessagePrimitive.Root
      data-slot="aui_spoken-message-root"
      data-role={role}
      data-voice-run={position}
      render={
        <div
          className={cn(
            "aui-spoken-message bg-muted/40 mx-2 px-3 py-1.5 [contain-intrinsic-size:auto_48px] [content-visibility:auto]",
            position === "single" && "rounded-md py-2",
            position === "start" && "rounded-t-xl pt-2",
            position === "middle" && "-mt-6",
            position === "end" && "-mt-6 rounded-b-xl pb-2",
          )}
        />
      }
    >
      {opensExchange && (
        <div
          data-slot="aui_spoken-exchange-header"
          className="text-muted-foreground mb-1.5 flex items-start gap-2 text-sm"
        >
          <IconSlot>
            <PhoneIcon aria-hidden="true" className="size-3.5 shrink-0" />
          </IconSlot>
          <span>Voice conversation</span>
        </div>
      )}
      <div
        data-slot="aui_spoken-message-content"
        className="text-foreground flex items-start gap-2 text-sm leading-relaxed"
      >
        <IconSlot className="text-muted-foreground" aria-hidden>
          {role === "user" ? (
            <MicIcon aria-hidden="true" className="size-3.5 shrink-0" />
          ) : (
            <AudioLinesIcon aria-hidden="true" className="size-3.5 shrink-0" />
          )}
        </IconSlot>
        <span className="sr-only">{role === "user" ? "You said" : "Assistant said"}</span>
        <div className="min-w-0 flex-1 wrap-break-word">
          <MessagePrimitive.Parts components={{ Text: SpokenText }} />
          {isSpeaking && (
            <span
              data-slot="aui_spoken-message-indicator"
              role="status"
              className="ms-1 animate-pulse"
              aria-label="Assistant is speaking"
            >
              <StatusDot tone="muted" />
            </span>
          )}
        </div>
        <SpokenActionBar />
      </div>
    </MessagePrimitive.Root>
  );
};
const SpokenActionBar: FC = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="always"
      render={<div className="aui-spoken-action-bar text-muted-foreground flex shrink-0 gap-control-gap" />}
    >
      <ActionBarPrimitive.Copy asChild>
        <TooltipIconButton tooltip="Copy">
          <AuiIf condition={(s) => s.message.isCopied}>
            <CheckIcon aria-hidden="true" className="size-4 shrink-0" />
          </AuiIf>
          <AuiIf condition={(s) => !s.message.isCopied}>
            <CopyIcon aria-hidden="true" className="size-4 shrink-0" />
          </AuiIf>
        </TooltipIconButton>
      </ActionBarPrimitive.Copy>
    </ActionBarPrimitive.Root>
  );
};
const FOCUSABLE_SELECTOR =
  "a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1']):not([disabled])";
const nextFocusable = (start: Element) => {
  for (let element = start.nextElementSibling; element; element = element.nextElementSibling) {
    const target = element.matches(FOCUSABLE_SELECTOR) ? element : element.querySelector(FOCUSABLE_SELECTOR);
    if (target instanceof HTMLElement) return target;
  }
  return null;
};
const ThreadLoadEarlier: FC = () => {
  const visible = useAuiState((s) => s.thread.hasEarlier || s.thread.isLoadingEarlier);
  const loading = useAuiState((s) => s.thread.isLoadingEarlier);
  const slotRef = useRef<HTMLDivElement>(null);
  const focusedRef = useRef<Element | null>(null);
  // The last page removes the button; a keyboard user on it continues from the
  // next control in tab order rather than from the document body.
  useLayoutEffect(() => {
    const focused = focusedRef.current;
    const slot = slotRef.current;
    if (visible || !focused || focused.isConnected || !slot) return;
    focusedRef.current = null;
    const active = document.activeElement;
    if (active && active !== document.body) return;
    nextFocusable(slot)?.focus();
  }, [visible]);
  return (
    <div
      ref={slotRef}
      className="contents"
      onFocus={(event) => {
        focusedRef.current = event.target;
      }}
    >
      <span role="status" className="sr-only">
        {loading ? "Loading earlier messages" : ""}
      </span>
      {visible && (
        <ThreadPrimitive.LoadEarlier asChild>
          <Button variant="ghost" loading={loading} data-slot="aui_thread-load-earlier">
            <ChevronUpIcon aria-hidden="true" data-icon="inline-start" />
            <span className={cn(loading && "shimmer motion-reduce:animate-none")}>
              {loading ? "Loading earlier messages" : "Load earlier messages"}
            </span>
          </Button>
        </ThreadPrimitive.LoadEarlier>
      )}
    </div>
  );
};
const ThreadScrollToBottom: FC = () => {
  return (
    <ThreadPrimitive.ScrollToBottom asChild>
      <TooltipIconButton
        tooltip="Scroll to bottom"
        variant="default"
        hitArea="large"
        className="mb-2 justify-self-center group-data-short-viewport/thread-viewport:mb-0 group-data-short-viewport/thread-viewport:self-center disabled:hidden"
      >
        <ArrowDownIcon aria-hidden="true" className="size-4 shrink-0" />
      </TooltipIconButton>
    </ThreadPrimitive.ScrollToBottom>
  );
};
const ThreadWelcome: FC = () => {
  return (
    <div className="aui-thread-welcome-root mb-6 flex flex-col px-2 group-data-short-viewport/thread-viewport:mb-2">
      <p className="aui-thread-welcome-message-inner fade-in slide-in-from-bottom-1 animate-in fill-mode-both text-2xl font-medium tracking-tight duration-200 group-data-short-viewport/thread-viewport:text-base">
        How can I help you today?
      </p>
    </div>
  );
};
const ThreadSuggestions: FC = () => {
  return (
    <div className="aui-thread-welcome-suggestions flex w-full flex-col group-data-short-viewport/thread-viewport:empty:hidden">
      <ThreadPrimitive.Suggestions>{() => <ThreadSuggestionItem />}</ThreadPrimitive.Suggestions>
    </div>
  );
};
const ThreadSuggestionItem: FC = () => {
  return (
    <div className="aui-thread-welcome-suggestion-display fade-in slide-in-from-bottom-2 animate-in fill-mode-both duration-200">
      <SuggestionPrimitive.Trigger
        send
        render={
          <AnalyticsButton
            component="ThreadSuggestionItem"
            type="button"
            className="aui-thread-welcome-suggestion group hover:bg-foreground/[0.03] focus-visible:ring-focus flex w-full items-start gap-2.5 rounded-md px-2 py-2 text-start text-sm transition-colors outline-none focus-visible:ring-(length:--focus-line) motion-reduce:transition-none"
          />
        }
      >
        <IconSlot className="text-muted-foreground transition-colors group-hover:text-foreground motion-reduce:transition-none">
          <ChevronRightIcon aria-hidden="true" className="size-4 rtl:rotate-180" />
        </IconSlot>
        <span className="min-w-0 flex-1 truncate">
          <SuggestionPrimitive.Title
            render={<span className="aui-thread-welcome-suggestion-text-1 text-foreground" />}
          />{" "}
          <SuggestionPrimitive.Description
            render={<span className="aui-thread-welcome-suggestion-text-2 text-muted-foreground empty:hidden" />}
          />
        </span>
      </SuggestionPrimitive.Trigger>
    </div>
  );
};
const Composer: FC<{
  autoFocus: boolean;
  header: ReactNode;
  inputRef?: Ref<HTMLTextAreaElement> | undefined;
}> = ({ autoFocus, header, inputRef }) => {
  const { ComposerActions } = useContext(ThreadComponentsContext);
  const hasDictation = useAuiState((s) => s.thread.capabilities.dictation);
  const canUseInlineLayout = !ComposerActions && !hasDictation;
  const isTouch = useDensity() === "touch";
  // A phone gives the reply the height that a second row of controls would take. Below 300px the placeholder would wrap.
  const isInline = isTouch && canUseInlineLayout;
  return (
    <ComposerPrimitive.Root render={<form className="aui-composer-root relative flex w-full flex-col gap-2" />}>
      {header}
      <ComposerPrimitive.AttachmentDropzone
        render={
          <div
            data-slot="aui_composer-shell"
            className={cn(
              "border-input bg-field ring-focus data-[dragging=true]:border-ring flex w-full cursor-text flex-col gap-2 rounded-(--composer-radius) border p-(--composer-padding) transition-[border-color] has-[>textarea:focus-visible]:border-focus has-[>textarea:focus-visible]:ring-(length:--focus-extra) data-[dragging=true]:border-dashed data-[dragging=true]:bg-[color-mix(in_oklab,var(--color-accent)_50%,var(--color-background))] motion-reduce:transition-none forced-colors:has-[>textarea:focus-visible]:outline-2 forced-colors:has-[>textarea:focus-visible]:outline-solid",
              canUseInlineLayout &&
                "group-data-short-viewport/thread-viewport:@min-[240px]:grid group-data-short-viewport/thread-viewport:@min-[240px]:grid-cols-[minmax(0,1fr)_auto] group-data-short-viewport/thread-viewport:@min-[240px]:items-end group-data-short-viewport/thread-viewport:@min-[240px]:[&>.aui-composer-attachments]:col-span-full",
              isInline &&
                "@min-[300px]:grid @min-[300px]:grid-cols-[minmax(0,1fr)_auto] @min-[300px]:items-end @min-[300px]:[&>.aui-composer-attachments]:col-span-full",
            )}
          />
        }
      >
        <ComposerAttachments />
        <ComposerPrimitive.Input
          ref={inputRef}
          placeholder="Send a message..."
          rows={1}
          autoFocus={autoFocus}
          enterKeyHint="send"
          aria-label="Message input"
          render={
            <AnalyticsTextarea
              component="Composer"
              className={cn(
                // Some browsers omit vertical padding when sizing an empty field to a wrapped placeholder.
                "aui-composer-input caret-primary placeholder:text-muted-foreground field-sizing-content max-h-48 min-h-10 w-full resize-none bg-transparent px-2.5 py-1 text-lg leading-6 outline-none placeholder-shown:mt-1 placeholder-shown:min-h-9 placeholder-shown:pt-0",
                canUseInlineLayout &&
                  "group-data-short-viewport/thread-viewport:@min-[240px]:mt-0 group-data-short-viewport/thread-viewport:@min-[240px]:min-h-control group-data-short-viewport/thread-viewport:@min-[240px]:px-1 group-data-short-viewport/thread-viewport:@min-[240px]:py-0 group-data-short-viewport/thread-viewport:@min-[240px]:text-sm group-data-short-viewport/thread-viewport:@min-[240px]:leading-5",
                // 16px is the smallest text iOS leaves alone; it zooms the page into a field with anything smaller.
                isTouch && "text-base",
                // One line of text sits centred beside the buttons: a 24px line and 7px above and below it fill 38px.
                isInline &&
                  "@min-[300px]:min-h-control @min-[300px]:py-[7px] @min-[300px]:placeholder-shown:mt-0 @min-[300px]:placeholder-shown:min-h-control @min-[300px]:placeholder-shown:pt-[7px]",
              )}
            />
          }
        />
        <ComposerAction />
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
};
const ComposerAction: FC = () => {
  const { ComposerActions } = useContext(ThreadComponentsContext);
  // The stop control only cancels the send while no run it could stop is going.
  const isSending = useAuiState(
    (s) => s.composer.submission !== undefined && !(s.thread.isRunning && s.thread.capabilities.cancel),
  );
  return (
    <div className="aui-composer-action-wrapper relative flex flex-wrap items-center justify-between gap-control-gap">
      <ComposerAddAttachment />
      <div className="ms-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-control-gap">
        {ComposerActions && <ComposerActions />}
        <AuiIf condition={(s) => s.thread.capabilities.dictation}>
          <AuiIf condition={(s) => s.composer.dictation == null}>
            <ComposerPrimitive.Dictate asChild>
              <TooltipIconButton
                tooltip="Voice Input"
                side="bottom"
                type="button"
                variant="ghost"
                aria-label="Start Voice Input"
              >
                <MicIcon aria-hidden="true" className="size-4 shrink-0" />
              </TooltipIconButton>
            </ComposerPrimitive.Dictate>
          </AuiIf>
          <AuiIf condition={(s) => s.composer.dictation != null}>
            <ComposerPrimitive.StopDictation asChild>
              <TooltipIconButton
                tooltip="Stop Dictation"
                side="bottom"
                type="button"
                variant="ghost"
                aria-label="Stop Voice Input"
              >
                <SquareIcon aria-hidden="true" className="size-3.5 shrink-0 animate-pulse motion-reduce:animate-none" />
              </TooltipIconButton>
            </ComposerPrimitive.StopDictation>
          </AuiIf>
        </AuiIf>
        <AuiIf
          condition={(s) =>
            (!s.composer.canCancel || (s.thread.voice !== undefined && s.composer.submission === undefined)) &&
            !shouldShowComposerResume(s)
          }
        >
          <ComposerPrimitive.Send asChild>
            <TooltipIconButton
              tooltip="Send Message"
              side="bottom"
              type="button"
              variant="default"
              aria-label="Send Message"
            >
              <ArrowUpIcon aria-hidden="true" className="size-4 shrink-0" />
            </TooltipIconButton>
          </ComposerPrimitive.Send>
        </AuiIf>
        <AuiIf condition={shouldShowComposerResume}>
          <ComposerPrimitive.Resume asChild>
            <TooltipIconButton
              tooltip="Resume Generating"
              side="bottom"
              type="button"
              variant="default"
              aria-label="Resume Generating"
            >
              <PlayIcon aria-hidden="true" className="size-4 shrink-0" />
            </TooltipIconButton>
          </ComposerPrimitive.Resume>
        </AuiIf>
        <AuiIf
          condition={(s) =>
            s.composer.canCancel && (s.thread.voice === undefined || s.composer.submission !== undefined)
          }
        >
          <ComposerPrimitive.Cancel asChild>
            <TooltipIconButton
              type="button"
              variant="default"
              side="top"
              tooltip={isSending ? "Cancel Sending" : "Stop Generating"}
            >
              <SquareIcon aria-hidden="true" className="size-3 shrink-0 fill-current" />
            </TooltipIconButton>
          </ComposerPrimitive.Cancel>
        </AuiIf>
      </div>
    </div>
  );
};
const MessageError: FC = () => {
  return (
    <MessagePrimitive.Error>
      <ErrorPrimitive.Root
        role="alert"
        render={
          <div className="aui-message-error-root border-destructive bg-destructive/10 text-destructive mt-2 rounded-md border p-2 text-sm" />
        }
      >
        <ErrorPrimitive.Message render={<span className="aui-message-error-message line-clamp-2" />} />
      </ErrorPrimitive.Root>
    </MessagePrimitive.Error>
  );
};
// A tool call that runs says so itself; the dot is for the time between.
const AssistantWorkingDot: FC = () => {
  const isToolRunning = useAuiState((s) =>
    s.message.parts.some((part) => part.type === "tool-call" && part.status.type === "running"),
  );
  if (isToolRunning) return null;
  return (
    <span data-slot="aui_assistant-message-indicator" className="animate-pulse" aria-label="Assistant is working">
      <StatusDot tone="muted" />
    </span>
  );
};
const AssistantMessage: FC = () => {
  const {
    ToolFallback: ToolFallbackComponent = ToolFallback,
    ToolGroup,
    ReasoningGroup,
    TaskGroup: TaskGroupComponent,
    AssistantText,
  } = useContext(ThreadComponentsContext);
  const groupBy = TaskGroupComponent ? taskAwareGroupBy : messageGroupBy;
  const ACTION_BAR_PT = "pt-1.5";
  // Keep the action bar inside the contained root's paint box, then cancel its reserved space in flow.
  const ACTION_BAR_HEIGHT = `min-h-7.5 ${ACTION_BAR_PT}`;
  return (
    <MessagePrimitive.Root
      data-slot="aui_assistant-message-root"
      data-role="assistant"
      render={
        <div className="fade-in slide-in-from-bottom-1 animate-in relative -mb-7.5 pb-7.5 duration-150 [contain-intrinsic-size:auto_200px] [content-visibility:auto]" />
      }
    >
      <div data-slot="aui_assistant-message-content" className="text-foreground px-2 leading-relaxed wrap-break-word">
        <MessagePrimitive.GroupedParts groupBy={groupBy}>
          {({ part, children }) => {
            switch (part.type) {
              case "group-chainOfThought":
                return (
                  <div
                    data-slot="aui_chain-of-thought"
                    // The default tool group brings its own spacing; a custom one shows its steps inline with the text.
                    className={ToolGroup && "my-3 first:mt-0 last:mb-1.5"}
                  >
                    {children}
                  </div>
                );
              case "group-task":
                return TaskGroupComponent ? <TaskGroupComponent group={part} /> : null;
              case "group-tool":
                if (ToolGroup) {
                  return <ToolGroup group={part}>{children}</ToolGroup>;
                }
                return (
                  <ToolGroupRoot variant="ghost">
                    <ToolGroupTrigger count={part.indices.length} active={part.status.type === "running"} />
                    <ToolGroupContent>{children}</ToolGroupContent>
                  </ToolGroupRoot>
                );
              case "group-reasoning": {
                if (ReasoningGroup) {
                  return <ReasoningGroup group={part}>{children}</ReasoningGroup>;
                }
                const running = part.status.type === "running";
                return (
                  <ReasoningRoot streaming={running}>
                    <ReasoningTrigger active={running} duration={reasoningDuration(part.timing)} />
                    <ReasoningContent aria-busy={running}>
                      <ReasoningText>{children}</ReasoningText>
                    </ReasoningContent>
                  </ReasoningRoot>
                );
              }
              case "text":
                return AssistantText ? <AssistantText {...part} /> : <MarkdownText />;
              case "reasoning":
                return <Reasoning {...part} />;
              case "tool-call":
                return part.toolUI ?? <ToolFallbackComponent {...part} />;
              case "data":
                return part.dataRendererUI;
              case "file":
                return (
                  <div data-slot="aui_assistant-message-file" className="py-1">
                    <MessageFile {...part} />
                  </div>
                );
              case "image":
                return (
                  <div data-slot="aui_assistant-message-image" className="py-1">
                    <Image {...part} />
                  </div>
                );
              case "indicator":
                return <AssistantWorkingDot />;
              default:
                return null;
            }
          }}
        </MessagePrimitive.GroupedParts>
        <MessageError />
      </div>

      <div data-slot="aui_assistant-message-footer" className={cn("ms-2 flex items-center", ACTION_BAR_HEIGHT)}>
        <BranchPicker />
        <AssistantActionBar />
      </div>
    </MessagePrimitive.Root>
  );
};
const AssistantActionBar: FC = () => {
  const { container: portalContainer, isReady: isPortalReady } = useResolvedPortalContainer();
  const density = useDensity();
  const actions = useRef<HTMLDivElement>(null);

  return (
    <ActionBarPrimitive.Root
      ref={actions}
      hideWhenRunning
      autohide="not-last"
      render={
        <div className="aui-assistant-action-bar-root text-muted-foreground animate-in fade-in col-start-3 row-start-2 flex flex-wrap gap-control-gap duration-200" />
      }
    >
      <TooltipProvider>
        <ActionBarPrimitive.Copy asChild>
          <AssistantReplyAction tooltip="Copy" anchor={actions}>
            <AuiIf condition={(s) => s.message.isCopied}>
              <CheckIcon aria-hidden="true" className="size-4 shrink-0" />
            </AuiIf>
            <AuiIf condition={(s) => !s.message.isCopied}>
              <CopyIcon aria-hidden="true" className="size-4 shrink-0" />
            </AuiIf>
          </AssistantReplyAction>
        </ActionBarPrimitive.Copy>
        <AuiIf condition={(s) => s.thread.capabilities.feedback}>
          <ActionBarPrimitive.FeedbackPositive asChild>
            <AssistantReplyAction tooltip="Helpful" anchor={actions}>
              <ThumbsUpIcon aria-hidden="true" className="size-4 shrink-0" />
            </AssistantReplyAction>
          </ActionBarPrimitive.FeedbackPositive>
          <ActionBarPrimitive.FeedbackNegative asChild>
            <AssistantReplyAction tooltip="Not helpful" anchor={actions}>
              <ThumbsDownIcon aria-hidden="true" className="size-4 shrink-0" />
            </AssistantReplyAction>
          </ActionBarPrimitive.FeedbackNegative>
        </AuiIf>
        <ActionBarPrimitive.Reload asChild>
          <AssistantReplyAction tooltip="Refresh" anchor={actions}>
            <RefreshCwIcon aria-hidden="true" className="size-4 shrink-0" />
          </AssistantReplyAction>
        </ActionBarPrimitive.Reload>
        <ActionBarMorePrimitive.Root>
          <ActionBarMorePrimitive.Trigger asChild>
            <AssistantReplyAction tooltip="More" anchor={actions}>
              <MoreHorizontalIcon aria-hidden="true" className="size-4 shrink-0" />
            </AssistantReplyAction>
          </ActionBarMorePrimitive.Trigger>
          {isPortalReady && (
            <ActionBarMorePrimitive.Content
              data-density={density}
              side="bottom"
              align="start"
              sideOffset={6}
              asChild
              portalProps={{ container: portalContainer }}
            >
              <div className="aui-action-bar-more-content bg-popover text-popover-foreground data-[state=open]:fade-in-0  data-[state=open]:animate-in data-[state=closed]:fade-out-0  data-[state=closed]:animate-out data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[128px] overflow-hidden rounded-md border p-1.5">
                <ActionBarPrimitive.ExportMarkdown asChild>
                  <ActionBarMorePrimitive.Item asChild>
                    <IconText
                      render={<div />}
                      inline={false}
                      line="text"
                      gap="md"
                      startEnhancer={<DownloadIcon aria-hidden="true" className="size-4" />}
                      className="aui-action-bar-more-item hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer rounded-md px-2.5 py-1.5 text-sm outline-none select-none"
                    >
                      Export as Markdown
                    </IconText>
                  </ActionBarMorePrimitive.Item>
                </ActionBarPrimitive.ExportMarkdown>
              </div>
            </ActionBarMorePrimitive.Content>
          )}
        </ActionBarMorePrimitive.Root>
      </TooltipProvider>
    </ActionBarPrimitive.Root>
  );
};
function AssistantReplyAction({
  anchor,
  children,
  className,
  tooltip,
  ...props
}: ComponentPropsWithRef<typeof Button> & { anchor: RefObject<HTMLDivElement | null>; tooltip: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="secondary"
            size="icon"
            aria-label={tooltip}
            {...props}
            className={(state) =>
              cn(
                "enabled:not-data-disabled:cursor-pointer aria-pressed:bg-accent",
                typeof className === "function" ? className(state) : className,
              )
            }
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent anchor={anchor} hideArrow side="inline-end" className="py-0.5 data-closed:animate-none">
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}
const MessageFile: FileMessagePartComponent = (part) => {
  const image = part.mimeType.toLowerCase().startsWith("image/")
    ? getFileHref(part.data, part.mimeType, part.sourceType)
    : null;
  if (!image) return <File {...part} />;
  return (
    <Image
      type="image"
      image={image}
      status={part.status}
      {...(part.filename !== undefined && { filename: part.filename })}
    />
  );
};
const UserFilePart: FileMessagePartComponent = (part) => (
  <div data-slot="aui_user-message-file" className="py-1">
    <MessageFile {...part} />
  </div>
);
const UserImagePart: ImageMessagePartComponent = (part) => (
  <div data-slot="aui_user-message-image" className="py-1">
    <Image {...part} />
  </div>
);
const UserMessage: FC = () => {
  const { UserText } = useContext(ThreadComponentsContext);
  return (
    <MessagePrimitive.Root
      data-slot="aui_user-message-root"
      data-role="user"
      // Sending scrolls the new message to the top of the panel. The box takes 8px of the gap above it, so the bubble
      // stops short of the panel's edge.
      render={
        <div className="not-first:-mt-2 not-first:pt-2 fade-in slide-in-from-bottom-1 animate-in grid auto-rows-auto grid-cols-[minmax(72px,1fr)_auto] content-start gap-y-2 px-2 duration-150 [contain-intrinsic-size:auto_200px] [content-visibility:auto] [&:where(>*)]:col-start-2" />
      }
    >
      <UserMessageAttachments />

      <div className="aui-user-message-content-wrapper relative col-start-2 min-w-0">
        <UserBubble
          maxWidth="full"
          className="aui-user-message-content peer has-[>[data-slot=bubble-content]:empty]:hidden"
        >
          <MessagePrimitive.Parts components={{ Text: UserText, File: UserFilePart, Image: UserImagePart }} />
        </UserBubble>
        <div className="aui-user-action-bar-wrapper absolute start-0 top-1/2 -translate-x-full -translate-y-1/2 pe-2 peer-has-[>[data-slot=bubble-content]:empty]:hidden rtl:translate-x-full">
          <UserActionBar />
        </div>
      </div>

      <BranchPicker data-slot="aui_user-branch-picker" className="col-span-full col-start-1 -me-1 justify-end" />
    </MessagePrimitive.Root>
  );
};
const UserActionBar: FC = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      render={<div className="aui-user-action-bar-root flex flex-col items-end" />}
    >
      <ActionBarPrimitive.Edit asChild>
        <TooltipIconButton tooltip="Edit" variant="secondary">
          <PencilIcon aria-hidden="true" className="size-4 shrink-0" />
        </TooltipIconButton>
      </ActionBarPrimitive.Edit>
    </ActionBarPrimitive.Root>
  );
};
const EditComposer: FC = () => {
  return (
    <MessagePrimitive.Root
      data-slot="aui_edit-composer-wrapper"
      render={<div className="flex flex-col px-2 [contain-intrinsic-size:auto_200px] [content-visibility:auto]" />}
    >
      <ComposerPrimitive.Root
        render={
          <form className="aui-edit-composer-root border-frame-edge focus-within:border-foreground/25 bg-secondary ms-auto flex w-full max-w-[85%] cursor-text flex-col rounded-(--composer-radius) border transition-[border-color]" />
        }
      >
        <ComposerPrimitive.Input
          aria-label="Edit message"
          autoFocus
          render={
            <AnalyticsTextarea
              component="EditComposer"
              className="aui-edit-composer-input text-foreground field-sizing-content max-h-48 min-h-14 w-full resize-none bg-transparent px-2 pt-2 pb-1 text-base outline-none"
            />
          }
        />
        <div className="aui-edit-composer-footer mx-2.5 mb-2.5 flex items-center gap-2 self-end">
          <ComposerPrimitive.Cancel asChild>
            <Button variant="ghost">
              <XIcon aria-hidden="true" data-icon="inline-start" />
              Cancel
            </Button>
          </ComposerPrimitive.Cancel>
          <ComposerPrimitive.Send asChild>
            <Button>
              <CheckIcon aria-hidden="true" data-icon="inline-start" />
              Update
            </Button>
          </ComposerPrimitive.Send>
        </div>
      </ComposerPrimitive.Root>
    </MessagePrimitive.Root>
  );
};
const BranchPicker: FC<BranchPickerPrimitive.Root.Props> = ({ className, ...rest }) => {
  return (
    <BranchPickerPrimitive.Root
      hideWhenSingleBranch
      {...rest}
      render={
        <div
          className={cn(
            "aui-branch-picker-root text-muted-foreground -ms-2 me-2 inline-flex items-center text-sm",
            className,
          )}
        />
      }
    >
      <BranchPickerPrimitive.Previous asChild>
        <TooltipIconButton tooltip="Previous">
          <ChevronLeftIcon aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Previous>
      <bdi dir="ltr">
        <BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
      </bdi>
      <BranchPickerPrimitive.Next asChild>
        <TooltipIconButton tooltip="Next">
          <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Next>
    </BranchPickerPrimitive.Root>
  );
};
