import type { ComponentProps, FormEventHandler, ReactElement, ReactNode } from "react";
import { CheckIcon, CircleAlertIcon, XIcon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import { Alert, AlertActions, AlertDescription } from "./Alert.js";
import { Button } from "./Button.js";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./Dialog.js";
import { cn } from "../utils/cn.js";
import { ScrollArea } from "./ScrollArea.js";

interface IFormDialogProps extends IDensityProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  size?: ComponentProps<typeof DialogContent>["size"];
  isBusy?: boolean;
  onSubmit?: FormEventHandler<HTMLFormElement>;
  submitLabel?: string;
  /** The icon before `submitLabel`, such as a plus for adding something; a check mark by default. */
  submitIcon?: ReactElement;
  submitVariant?: ComponentProps<typeof Button>["variant"];
  submitDisabled?: boolean;
  primaryAction?: ReactNode;
  cancelLabel?: string;
  /** The icon before `cancelLabel`, such as a check mark for "Done"; a cross by default. */
  cancelIcon?: ReactElement;
  /**
   * The message of an error alert between the body and the footer, which stays in view while the body scrolls. The alert
   * is a live region, so its message is announced.
   */
  error?: ReactNode;
  /**
   * A button that acts on the error, below its message and in the same alert. Use `Button`, or a native button with
   * `type="button"`, so it never submits the form. Renders nothing without `error`.
   */
  errorAction?: ReactNode;
  children: ReactNode;
}

/** Controlled dialog layout; the caller owns submission, validation, and pending state. */
export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  size,
  density,
  isBusy = false,
  onSubmit,
  submitLabel,
  submitIcon = <CheckIcon aria-hidden="true" data-icon="inline-start" />,
  submitVariant,
  submitDisabled = false,
  primaryAction,
  cancelLabel = "Cancel",
  cancelIcon = <XIcon aria-hidden="true" data-icon="inline-start" />,
  error,
  errorAction,
  children,
}: IFormDialogProps): ReactElement {
  const isFullscreen = size === "fullscreen";
  const hasErrorAction = errorAction != null && typeof errorAction !== "boolean";
  const body = (
    <>
      {/* The last control's tap area reaches up to 8px past its painted edge. The body takes that much of the gap above
          the footer, so a form that fits shows no scrollbar and nothing visible moves. The scroll area clips what leaves it, so it also
          takes 4px on the other sides for a control's focus ring. */}
      <ScrollArea density={density} grow={isFullscreen} className="-mx-1 -mt-1 -mb-2">
        <div
          className={cn(
            "flex flex-col gap-panel px-1 pt-1 pb-2 group-data-has-overflow-y/scroll-area:pe-4.5",
            isFullscreen && "min-h-full",
          )}
        >
          {children}
        </div>
      </ScrollArea>
      {/* Outside the scrolling body, so a failed submission shows beside the button that caused it however tall the form
          is. A very long message scrolls in place instead of pushing the footer out. */}
      {error && (
        <ScrollArea density={density} className="max-h-[calc(0.3*var(--visible-height,100dvh))] shrink-0">
          <Alert variant="destructive" density={density}>
            <CircleAlertIcon aria-hidden="true" />
            <AlertDescription>{error}</AlertDescription>
            {hasErrorAction && <AlertActions>{errorAction}</AlertActions>}
          </Alert>
        </ScrollArea>
      )}
      <DialogFooter density={density}>
        <DialogClose render={<Button variant="outline" density={density} disabled={isBusy} />}>
          {cancelIcon}
          {cancelLabel}
        </DialogClose>
        {primaryAction ??
          (submitLabel && (
            <Button type="submit" variant={submitVariant} density={density} disabled={isBusy || submitDisabled}>
              {submitIcon}
              {submitLabel}
            </Button>
          ))}
      </DialogFooter>
    </>
  );
  return (
    <Dialog
      open={open}
      onOpenChange={(next, details) => {
        if (isBusy) details.cancel();
        else onOpenChange(next);
      }}
    >
      <DialogContent data-testid="FormDialog" size={size} density={density} showCloseButton={!isBusy}>
        <DialogHeader density={density}>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {onSubmit ? (
          <form
            className={cn("flex min-h-0 flex-col gap-panel", isFullscreen && "flex-1")}
            onSubmit={(event) => {
              if (isBusy) event.preventDefault();
              else onSubmit(event);
            }}
          >
            {body}
          </form>
        ) : (
          body
        )}
      </DialogContent>
    </Dialog>
  );
}
