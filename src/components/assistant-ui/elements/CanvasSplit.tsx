import { IconText } from "../../IconText.js";
import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { CheckIcon, CopyIcon, FileTextIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { UserBubble } from "./UserBubble.js";
import { paper } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export function CanvasSplit({ layout = "card", children, ...props }: ICanvasSplitProps): JSX.Element {
  return (
    <div
      data-testid="CanvasSplit"
      data-slot="canvas-split"
      data-layout={layout}
      data-scroll="none"
      className={cn(
        "group/canvas-split @container w-full overflow-hidden",
        layout === "card" ? cn(paper, "max-w-3xl rounded-md") : "flex h-full min-h-0 flex-col bg-background",
      )}
      {...props}
    >
      <div
        className={cn("flex flex-col", layout === "card" ? "@xl:h-80 @xl:flex-row" : "min-h-0 flex-1 @3xl:flex-row")}
      >
        {children}
      </div>
    </div>
  );
}
export function CanvasSplitThread({ ...props }: CanvasSplitThreadProps): JSX.Element {
  return (
    <div
      data-testid="CanvasSplitThread"
      data-slot="canvas-split-thread"
      className={cn(
        "flex flex-col gap-3 border-2 border-transparent border-b-border p-panel outline-none focus-visible:border-focus",
        "group-data-[layout=card]/canvas-split:@xl:w-[240px] group-data-[layout=card]/canvas-split:@xl:shrink-0 group-data-[layout=card]/canvas-split:@xl:overflow-y-auto group-data-[layout=card]/canvas-split:@xl:not-focus-visible:border-e-border group-data-[layout=card]/canvas-split:@xl:not-focus-visible:border-b-transparent",
        "group-data-[layout=fill]/canvas-split:min-h-0 group-data-[layout=fill]/canvas-split:flex-1 group-data-[layout=fill]/canvas-split:overflow-y-auto group-data-[layout=fill]/canvas-split:@3xl:w-[clamp(320px,36%,440px)] group-data-[layout=fill]/canvas-split:@3xl:flex-none group-data-[layout=fill]/canvas-split:@3xl:not-focus-visible:border-e-border group-data-[layout=fill]/canvas-split:@3xl:not-focus-visible:border-b-transparent",
      )}
      {...props}
    />
  );
}
export function CanvasSplitMessage({ speaker, ...props }: ICanvasSplitMessageProps): JSX.Element {
  if (speaker === "user")
    return (
      <UserBubble
        data-testid="CanvasSplitMessage"
        data-slot="canvas-split-message"
        data-speaker={speaker}
        className="fade-in animate-in fill-mode-both duration-300 motion-reduce:animate-none"
        {...props}
      />
    );
  return (
    <div
      data-testid="CanvasSplitMessage"
      data-slot="canvas-split-message"
      data-speaker={speaker}
      className="fade-in animate-in fill-mode-both text-sm leading-relaxed duration-300 motion-reduce:animate-none"
      {...props}
    />
  );
}
export function CanvasSplitDocument({ ...props }: CanvasSplitDocumentProps): JSX.Element {
  return (
    <div
      data-testid="CanvasSplitDocument"
      data-slot="canvas-split-document"
      className={cn("flex min-h-0 min-w-0 flex-1 flex-col")}
      {...props}
    />
  );
}
export function CanvasSplitHeader({
  title,
  version,
  saved,
  onCopy,
  onClose,
  ...props
}: ICanvasSplitHeaderProps): JSX.Element {
  return (
    <div
      data-testid="CanvasSplitHeader"
      data-slot="canvas-split-header"
      className={cn("border-border flex shrink-0 items-center gap-2 border-b px-panel py-control-y")}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <IconSlot text="base">
          <FileTextIcon aria-hidden="true" className="size-4" />
        </IconSlot>
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
          {/* Its width counts in full when the line breaks, so the version and state wrap below before the title shortens. */}
          <span className="min-w-0 grow truncate text-base font-medium">{title}</span>
          <span className={"flex shrink-0 gap-2 text-sm text-muted-foreground tabular-nums"}>
            <span>v{version}</span>
            <span className={cn("transition-colors duration-300", saved && "text-success")}>
              {saved ? (
                <IconText
                  line="text"
                  gap="xs"
                  startEnhancer={<CheckIcon aria-hidden="true" className="size-3.5 text-success" />}
                >
                  saved
                </IconText>
              ) : (
                "editing"
              )}
            </span>
          </span>
        </div>
      </div>
      <Button
        type="button"
        aria-label={`Copy ${title}`}
        onClick={onCopy}
        disabled={!onCopy}
        variant="outline"
        hitArea="large"
        size="icon"
      >
        <CopyIcon aria-hidden="true" />
      </Button>
      <Button
        type="button"
        aria-label="Close the canvas"
        onClick={onClose}
        disabled={!onClose}
        variant="outline"
        hitArea="large"
        size="icon"
      >
        <XIcon aria-hidden="true" />
      </Button>
    </div>
  );
}
export function CanvasSplitBody({ writing, children, ...props }: ICanvasSplitBodyProps): JSX.Element {
  return (
    <div
      data-testid="CanvasSplitBody"
      data-slot="canvas-split-body"
      className={cn(
        "flex flex-1 flex-col gap-1.5 overflow-y-auto border-2 border-transparent p-panel outline-none focus-visible:border-focus",
        "group-data-[layout=card]/canvas-split:min-h-[144px] group-data-[layout=fill]/canvas-split:min-h-0",
      )}
      {...props}
    >
      {children}
      {writing && (
        <span
          aria-hidden
          className="bg-foreground/70 h-[1.05em] w-[2px] animate-pulse rounded-full motion-reduce:animate-none"
        />
      )}
    </div>
  );
}
export function CanvasSplitLine({ heading, ...props }: ICanvasSplitLineProps): JSX.Element {
  return (
    <p
      data-testid="CanvasSplitLine"
      data-slot="canvas-split-line"
      className={cn(
        "fade-in slide-in-from-bottom-1 animate-in fill-mode-both text-base leading-relaxed duration-300",
        heading ? "text-foreground/95 font-medium" : "text-muted-foreground",
      )}
      {...props}
    />
  );
}
interface ICanvasSplitMessageProps extends Omit<ComponentProps<"div">, "className" | "style"> {
  speaker: "user" | "assistant";
}
interface ICanvasSplitHeaderProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "title">,
  "className" | "style"
> {
  title: string;
  version: number;
  saved: boolean;
  onCopy?: () => void;
  onClose?: () => void;
}
interface ICanvasSplitBodyProps extends Omit<ComponentProps<"div">, "className" | "style"> {
  writing?: boolean;
}
interface ICanvasSplitLineProps extends Omit<ComponentProps<"p">, "className" | "style"> {
  heading?: boolean;
}
interface ICanvasSplitProps extends Omit<ComponentProps<"div">, "className" | "style"> {
  /**
   * - `card`: a framed demo-sized card.
   * - `fill`: fills its container as a page layout; the thread and document panes scroll independently and stack
   *   below a 48rem container width.
   */
  layout?: "card" | "fill";
}
type CanvasSplitThreadProps = Omit<ComponentProps<"div">, "className" | "style">;
type CanvasSplitDocumentProps = Omit<ComponentProps<"div">, "className" | "style">;
