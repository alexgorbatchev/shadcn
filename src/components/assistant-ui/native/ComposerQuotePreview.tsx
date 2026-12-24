import { AnalyticsNamedButton } from "../../analytics/AnalyticsNamedButton.js";
import { type ReactElement } from "react";
import { type ComponentProps } from "react";
import { memo } from "react";

import { ComposerPrimitive } from "@assistant-ui/react";
import { QuoteIcon, XIcon } from "lucide-react";
import { RowIcon } from "../elements/RowIcon.js";

type ComposerQuotePreviewRootProps = Omit<ComponentProps<typeof ComposerPrimitive.Quote>, "className" | "style">;
type ComposerQuotePreviewTextProps = Omit<ComponentProps<typeof ComposerPrimitive.QuoteText>, "className" | "style">;
type ComposerQuotePreviewDismissProps = Omit<
  ComponentProps<typeof ComposerPrimitive.QuoteDismiss>,
  "className" | "style"
>;
export function ComposerQuotePreviewRoot(props: ComposerQuotePreviewRootProps): ReactElement {
  return (
    <ComposerPrimitive.Quote
      data-slot="composer-quote"
      {...props}
      render={
        <div
          data-testid="ComposerQuotePreviewRoot"
          className="bg-secondary mx-1 mt-1 flex items-start gap-1 rounded-sm px-2 py-1"
        />
      }
    />
  );
}
export function ComposerQuotePreviewIcon(): ReactElement {
  return (
    <RowIcon text="sm">
      <QuoteIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
    </RowIcon>
  );
}
export function ComposerQuotePreviewText(props: ComposerQuotePreviewTextProps): ReactElement {
  return (
    <ComposerPrimitive.QuoteText
      data-slot="composer-quote-text"
      {...props}
      render={
        <span
          data-testid="ComposerQuotePreviewText"
          className="text-muted-foreground line-clamp-2 min-w-0 flex-1 text-sm"
        />
      }
    />
  );
}
export function ComposerQuotePreviewDismiss({ children, ...props }: ComposerQuotePreviewDismissProps): ReactElement {
  return (
    <ComposerPrimitive.QuoteDismiss
      data-slot="composer-quote-dismiss"
      {...props}
      render={
        <AnalyticsNamedButton
          component="ComposerQuotePreviewDismiss"
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Dismiss quote"
          data-testid="ComposerQuotePreviewDismiss"
        />
      }
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ComposerPrimitive.QuoteDismiss>
  );
}
export const ComposerQuotePreview = Object.assign(
  memo(function ComposerQuotePreview(props: ComposerQuotePreviewRootProps): ReactElement {
    return (
      <ComposerQuotePreviewRoot {...props}>
        <ComposerQuotePreviewIcon />
        <ComposerQuotePreviewText />
        <ComposerQuotePreviewDismiss />
      </ComposerQuotePreviewRoot>
    );
  }),
  {
    Root: ComposerQuotePreviewRoot,
    Icon: ComposerQuotePreviewIcon,
    Text: ComposerQuotePreviewText,
    Dismiss: ComposerQuotePreviewDismiss,
  },
);
