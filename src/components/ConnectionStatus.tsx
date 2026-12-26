import type { ComponentProps, ReactElement } from "react";
import { CircleCheckIcon, CircleDashedIcon, Loader2Icon, RotateCcwIcon, UnplugIcon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import { Badge } from "./Badge.js";
import { Button } from "./Button.js";
import type { StreamState } from "./reconnecting-stream/types.js";

type ConnectionStatusLabels = Readonly<Record<StreamState, string>>;

const DEFAULT_LABELS: ConnectionStatusLabels = {
  idle: "Not connected",
  connecting: "Connecting",
  open: "Connected",
  reconnecting: "Reconnecting",
  ended: "Disconnected",
};
const BADGE_VARIANTS: Record<StreamState, ComponentProps<typeof Badge>["variant"]> = {
  idle: "secondary",
  connecting: "secondary",
  open: "success",
  reconnecting: "warning",
  ended: "destructive",
};
const ICONS: Record<StreamState, typeof CircleCheckIcon> = {
  idle: CircleDashedIcon,
  connecting: Loader2Icon,
  open: CircleCheckIcon,
  reconnecting: Loader2Icon,
  ended: UnplugIcon,
};

interface IConnectionStatusProps
  extends Omit<ComponentProps<"span">, "children" | "className" | "style" | "role">, IDensityProps {
  /** The state of the connection, such as `useReconnectingStream` reports. */
  state: StreamState;
  /** Replaces the wording of the states named, such as `{ open: "Live" }`. */
  labels?: Partial<ConnectionStatusLabels> | undefined;
  /** Offers "Retry now" while the connection is down. */
  onRetry?: (() => void) | undefined;
}

/** Says whether live updates are arriving. A polite live region, so a change is announced without taking focus. */
function ConnectionStatus({ state, labels, onRetry, density, ...props }: IConnectionStatusProps): ReactElement {
  const Icon = ICONS[state];
  const isDown = state === "reconnecting" || state === "ended";
  return (
    <span
      {...props}
      data-slot="connection-status"
      data-state={state}
      data-density={density}
      className="inline-flex items-center gap-2"
    >
      <span role="status" className="inline-flex">
        <Badge variant={BADGE_VARIANTS[state]} density={density}>
          <Icon
            aria-hidden="true"
            data-icon="inline-start"
            className={state === "connecting" || state === "reconnecting" ? "animate-spin" : undefined}
          />
          {labels?.[state] ?? DEFAULT_LABELS[state]}
        </Badge>
      </span>
      {onRetry && isDown ? (
        <Button type="button" variant="ghost" size="sm" density={density} onClick={onRetry}>
          <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
          Retry now
        </Button>
      ) : null}
    </span>
  );
}

export { ConnectionStatus };
export type { ConnectionStatusLabels, IConnectionStatusProps };
