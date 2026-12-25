import { ArrowLeftRightIcon } from "lucide-react";
import { type ReactElement, type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";

/** Keep fixed-width examples and tables keyboard scrollable only when they overflow. */
export function ScrollableExample({
  children,
  label,
  hint,
}: {
  children: ReactNode;
  label: string;
  hint: string;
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
        <div id={hintId} className="flex items-start gap-2 text-sm">
          <ArrowLeftRightIcon className="mt-[0.125rem] size-4 shrink-0" aria-hidden="true" />
          {hint}
        </div>
      )}
      <div
        ref={viewport}
        role="region"
        aria-label={label}
        aria-describedby={overflows ? hintId : undefined}
        tabIndex={overflows ? 0 : undefined}
        className="overflow-x-auto p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        <div ref={content} className="min-w-min">
          {children}
        </div>
      </div>
    </div>
  );
}
