import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import type { StreamState } from "./reconnecting-stream/types.js";
type ConnectionStatusLabels = Readonly<Record<StreamState, string>>;
interface IConnectionStatusProps extends Omit<ComponentProps<"span">, "children" | "className" | "style" | "role">, IDensityProps {
    /** The state of the connection, such as `useReconnectingStream` reports. */
    state: StreamState;
    /** Replaces the wording of the states named, such as `{ open: "Live" }`. */
    labels?: Partial<ConnectionStatusLabels> | undefined;
    /** Offers "Retry now" while the connection is down. */
    onRetry?: (() => void) | undefined;
}
/** Says whether live updates are arriving. A polite live region, so a change is announced without taking focus. */
declare function ConnectionStatus({ state, labels, onRetry, density, ...props }: IConnectionStatusProps): ReactElement;
export { ConnectionStatus };
export type { ConnectionStatusLabels, IConnectionStatusProps };
