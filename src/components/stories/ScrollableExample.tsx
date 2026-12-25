import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { cn } from "../../utils/cn.js";
import { IconText } from "../IconText";
import { ScrollBar } from "../ScrollArea";
import { ArrowLeftRightIcon } from "lucide-react";
import { type ReactElement, type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";

/** Keep fixed-width examples and tables keyboard scrollable only when they overflow. */
export function ScrollableExample({
  children,
  label,
  hint,
  viewportClassName,
}: {
  children: ReactNode;
  label: string;
  hint: string;
  viewportClassName?: string;
}): ReactElement {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const hintId = useId();

  useLayoutEffect(() => {
    const region = viewport.current;
    const body = content.current;
    if (!region || !body) return;
    const measure = () => setOverflows(region.scrollWidth > region.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(region);
    observer.observe(body);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-w-0">
      {overflows && (
        <IconText
          id={hintId}
          inline={false}
          className="mb-2 text-sm"
          startEnhancer={<ArrowLeftRightIcon aria-hidden="true" />}
        >
          {hint}
        </IconText>
      )}
      <ScrollAreaPrimitive.Root className="group/example relative min-w-0">
        <ScrollAreaPrimitive.Viewport
          ref={viewport}
          role="region"
          aria-label={label}
          aria-describedby={overflows ? hintId : undefined}
          tabIndex={overflows ? 0 : -1}
          className={cn(
            "overflow-x-auto p-0.5 group-data-has-overflow-x/example:pb-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
            viewportClassName,
          )}
        >
          <ScrollAreaPrimitive.Content ref={content} className="min-w-min">
            {children}
          </ScrollAreaPrimitive.Content>
        </ScrollAreaPrimitive.Viewport>
        <ScrollBar orientation="horizontal" className="mx-0.5 mb-0.5" />
      </ScrollAreaPrimitive.Root>
    </div>
  );
}
