import { Controls } from "@storybook/addon-docs/blocks";
import { PlusIcon } from "lucide-react";
import { type ComponentProps, type CSSProperties, type ReactElement, useId } from "react";
import { ScrollableExample } from "../../src/components/stories/ScrollableExample";

/** Keep the reset button with its columns when the table needs horizontal scrolling. */
export function DocsControls(props: ComponentProps<typeof Controls>): ReactElement {
  const maskId = useId();
  return (
    <div className="sb-unstyled" style={{ "--docs-add-value": `url("#${maskId}")` } as CSSProperties}>
      <ScrollableExample label="Component properties" hint="Scroll sideways to see all columns">
        <Controls {...props} />
      </ScrollableExample>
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
