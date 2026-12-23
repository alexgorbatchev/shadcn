import type { ComponentProps, ReactElement, ReactNode } from "react";
import { CircleAlertIcon, RotateCcwIcon } from "lucide-react";
import { Alert, AlertActions, AlertDescription, AlertTitle } from "./Alert.js";
import { Button } from "./Button.js";
import { Spinner } from "./Spinner.js";

type ErrorAlertProps = Omit<ComponentProps<typeof Alert>, "title" | "variant" | "children"> & {
  /** What failed, such as "Could not load jobs". */
  title: ReactNode;
  /** Why, or what to do about it, in the reader's terms. */
  children?: ReactNode;
  /** Offers a retry button when given. */
  onRetry?: () => void;
  /** Keeps the message in place and the button busy while the retry runs. */
  isRetrying?: boolean;
  retryLabel?: string;
};

/** A failure inside a page, with an optional retry. */
function ErrorAlert({
  title,
  children,
  onRetry,
  isRetrying = false,
  retryLabel = "Try again",
  density,
  ...props
}: ErrorAlertProps): ReactElement {
  return (
    <Alert {...props} density={density} variant="destructive">
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      {children != null && <AlertDescription>{children}</AlertDescription>}
      {onRetry && (
        <AlertActions>
          <Button
            variant="outline"
            size="sm"
            density={density}
            disabled={isRetrying}
            // Keeps keyboard focus on the button while the retry runs.
            focusableWhenDisabled
            onClick={onRetry}
          >
            {isRetrying ? (
              <Spinner aria-hidden="true" data-icon="inline-start" className="size-3.5" />
            ) : (
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
            )}
            {retryLabel}
          </Button>
        </AlertActions>
      )}
    </Alert>
  );
}

export { ErrorAlert };
export type { ErrorAlertProps };
