import { Controls } from "@storybook/addon-docs/blocks";
import { ArrowLeftRightIcon, PlusIcon } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/** Keep the reset button with its columns and expose the table's scroll range to keyboard users. */
export function DocsControls(props: ComponentProps<typeof Controls>): ReactElement {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const hintId = useId();
  const maskId = useId();

  useLayoutEffect(() => {
    const region = viewport.current;
    const table = content.current;
    if (!region || !table) return;
    const measure = () => setOverflows(region.scrollWidth > region.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(region);
    observer.observe(table);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sb-unstyled" style={{ "--docs-add-value": `url("#${maskId}")` } as CSSProperties}>
      {overflows && (
        <div id={hintId} className="flex items-center gap-2 text-sm">
          <ArrowLeftRightIcon className="size-4" aria-hidden="true" />
          Scroll sideways to see all columns
        </div>
      )}
      <div
        ref={viewport}
        role="region"
        aria-label="Component properties"
        aria-describedby={overflows ? hintId : undefined}
        tabIndex={overflows ? 0 : undefined}
        className="overflow-x-auto px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        <div ref={content} className="min-w-min">
          <Controls {...props} />
        </div>
      </div>
      {/* Storybook owns the setter buttons and renders only their text. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <mask id={maskId} maskContentUnits="objectBoundingBox" style={{ maskType: "alpha" }}>
            <PlusIcon width="1" height="1" />
          </mask>
        </defs>
      </svg>
    </div>
  );
}
