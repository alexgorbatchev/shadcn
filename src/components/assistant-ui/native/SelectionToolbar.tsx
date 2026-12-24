import { AnalyticsNamedButton } from "../../analytics/AnalyticsNamedButton.js";
import { type ReactElement } from "react";
import { type ComponentProps } from "react";
import { memo } from "react";

import { SelectionToolbarPrimitive } from "@assistant-ui/react";
import { QuoteIcon } from "lucide-react";

type SelectionToolbarRootProps = Omit<ComponentProps<typeof SelectionToolbarPrimitive.Root>, "className" | "style">;
type SelectionToolbarQuoteProps = Omit<ComponentProps<typeof SelectionToolbarPrimitive.Quote>, "className" | "style">;
/**
 * Uses assistant-ui's native thread-scoped text selection and quote handling.
 * The upstream primitive portals into document.body; it does not support
 * PortalProvider or a styled ShadowRoot. Mount this surface in light DOM.
 */
export function SelectionToolbarRoot(props: SelectionToolbarRootProps): ReactElement {
  return (
    <SelectionToolbarPrimitive.Root
      data-slot="selection-toolbar"
      {...props}
      render={
        <div
          data-testid="SelectionToolbarRoot"
          className="bg-popover flex items-center gap-1 rounded-sm border border-border p-1"
        />
      }
    />
  );
}
export function SelectionToolbarQuote({ children, ...props }: SelectionToolbarQuoteProps): ReactElement {
  return (
    <SelectionToolbarPrimitive.Quote
      data-slot="selection-toolbar-quote"
      {...props}
      render={
        <AnalyticsNamedButton
          component="SelectionToolbarQuote"
          data-testid="SelectionToolbarQuote"
          type="button"
          variant="ghost"
          size="sm"
        />
      }
    >
      {children ?? (
        <>
          <QuoteIcon aria-hidden="true" data-icon="inline-start" />
          Quote
        </>
      )}
    </SelectionToolbarPrimitive.Quote>
  );
}
export const SelectionToolbar = Object.assign(
  memo(function SelectionToolbar(props: SelectionToolbarRootProps): ReactElement {
    return (
      <SelectionToolbarRoot {...props}>
        <SelectionToolbarQuote />
      </SelectionToolbarRoot>
    );
  }),
  { Root: SelectionToolbarRoot, Quote: SelectionToolbarQuote },
);
