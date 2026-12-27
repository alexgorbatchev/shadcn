import { useScrollLock } from "@assistant-ui/react";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { useRef, useState, type ComponentProps, type ReactElement } from "react";
import { cn } from "../../../utils/cn.js";
import { Collapsible, CollapsibleContent } from "../../Collapsible.js";

type ToolDisclosureRootProps = Omit<ComponentProps<typeof Collapsible>, "render" | "onOpenChange"> & {
  frameClassName: string;
  onOpenChange?: (open: boolean) => void;
};

export function ToolDisclosureRoot({
  frameClassName,
  open,
  defaultOpen = false,
  onOpenChange,
  ref,
  ...props
}: ToolDisclosureRootProps): ReactElement {
  const root = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs(root, ref);
  const lockScroll = useScrollLock(root, 200);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  return (
    <Collapsible
      {...props}
      ref={mergedRef}
      open={open ?? uncontrolledOpen}
      onOpenChange={(next) => {
        lockScroll();
        if (open === undefined) setUncontrolledOpen(next);
        onOpenChange?.(next);
      }}
      render={<div className={cn(frameClassName, "[--animation-duration:200ms]")} />}
    />
  );
}

type ToolDisclosureContentProps = Omit<ComponentProps<typeof CollapsibleContent>, "render"> & {
  frameClassName: string;
};

export function ToolDisclosureContent({ frameClassName, ...props }: ToolDisclosureContentProps): ReactElement {
  return (
    <CollapsibleContent
      {...props}
      render={
        <div
          className={cn(
            frameClassName,
            "group/collapsible-content relative overflow-hidden text-sm outline-none ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none",
            "data-closed:animate-collapsible-up data-open:animate-collapsible-down data-closed:fill-mode-forwards data-closed:pointer-events-none",
            "[--tw-duration:var(--animation-duration)]",
          )}
        />
      }
    />
  );
}
