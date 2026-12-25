import { forwardRef, type ComponentPropsWithoutRef, useCallback, useRef } from "react";
import { cn } from "../../../utils/cn.js";
import { floating } from "./constants.js";
import { useFitInComposer } from "../hooks/useFitInComposer.js";
interface IComposerMenuProps extends Omit<ComponentPropsWithoutRef<"div">, "className" | "style"> {
  open: boolean;
  align?: "start" | "end";
}
export const ComposerMenu = forwardRef<HTMLDivElement, IComposerMenuProps>(function ComposerMenu(
  { open, align = "start", children, ...props },
  ref,
) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const fit = useFitInComposer(menuRef, contentRef, align);
  const composedRef = useCallback(
    (node: HTMLDivElement | null) => {
      menuRef.current = node;
      if (typeof ref === "function") return ref(node);
      if (ref) ref.current = node;
      return undefined;
    },
    [ref],
  );
  return (
    <div
      data-testid="ComposerMenu"
      ref={composedRef}
      data-slot="composer-menu"
      data-scroll="none"
      data-open={open || undefined}
      inert={!open}
      style={fit ? { maxHeight: fit.maxHeight, maxWidth: fit.maxWidth, translate: `${fit.shift}px 0` } : undefined}
      className={cn(
        floating,
        "absolute z-10 flex w-full flex-col rounded-md",
        fit?.side === "bottom" ? "top-full mt-2" : "bottom-full mb-2",
        align === "start" ? "start-0" : "end-0",
        "transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
        open ? " opacity-100" : "pointer-events-none opacity-0",
      )}
      {...props}
    >
      <div className="min-h-0 overflow-y-auto">
        <div ref={contentRef} className="flex flex-col gap-0.5 p-1.5">
          {children}
        </div>
      </div>
    </div>
  );
});
