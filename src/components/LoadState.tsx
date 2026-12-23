import type { ReactElement, ReactNode } from "react";
import { ErrorAlert } from "./ErrorAlert.js";
import { Spinner } from "./Spinner.js";

/** The state of a request. A TanStack Query result fits as it is; anything with these fields works. */
export interface ILoadable<Data> {
  /** The latest loaded data, kept while it is refreshed or a refresh fails. */
  data: Data | undefined;
  /** The latest failure; null or undefined when there is none. */
  error: unknown;
  /** Whether a request is running now, the first one or a refresh. */
  isFetching?: boolean;
  /** Requests the data again. */
  refetch?: () => unknown;
}

interface ILoadStateProps<Data> {
  state: ILoadable<Data>;
  /** What is loading, in lower case as it reads in a sentence, such as "jobs". */
  label: string;
  /** Shown before the first data arrives, such as skeletons shaped like it. A centred spinner by default. */
  loading?: ReactNode;
  /** Words a failure for the reader. Without it, only the title shows, so an internal message never leaks. */
  describeError?: (error: unknown) => ReactNode;
  children: (data: Data) => ReactNode;
}

/**
 * Shows a request's loading, failed and loaded states. Data already loaded stays on screen when a refresh fails, under
 * the error.
 */
function LoadState<Data>({ state, label, loading, describeError, children }: ILoadStateProps<Data>): ReactElement {
  const { data, error, isFetching = false, refetch } = state;
  const hasData = data !== undefined;
  if (error != null) {
    const alert = (
      <ErrorAlert
        title={hasData ? `Could not refresh ${label}` : `Could not load ${label}`}
        isRetrying={isFetching}
        onRetry={refetch && (() => void refetch())}
      >
        {describeError?.(error)}
      </ErrorAlert>
    );
    return hasData ? (
      <div data-slot="load-state" className="flex min-w-0 flex-col gap-panel">
        {alert}
        {children(data)}
      </div>
    ) : (
      alert
    );
  }
  if (hasData) return <>{children(data)}</>;
  return (
    <>
      {loading ?? (
        <div data-slot="load-state" className="flex justify-center p-panel">
          <Spinner aria-label={`Loading ${label}`} />
        </div>
      )}
    </>
  );
}

export { LoadState };
export type { ILoadStateProps };
