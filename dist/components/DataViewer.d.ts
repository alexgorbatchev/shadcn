import { type ComponentProps, type ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type DataViewerProps = Omit<ComponentProps<"section">, "children"> & IDensityProps & {
    /** JSON-compatible data to present. */
    value: unknown;
    /** Accessible name of the view. */
    label?: string;
    /** Turns a property key into its visible label. Defaults to `formatDataLabel`. */
    formatLabel?: (key: string) => string;
};
/** Turns keys such as `track_id`, `playlistIds`, or `original-path` into "Track ID", "Playlist IDs", or "Original path". */
declare function formatDataLabel(key: string): string;
/** Presents JSON-compatible data as labelled, nested lists that people can read without knowing JSON. */
declare function DataViewer({ value, label, formatLabel, density, className, ...props }: DataViewerProps): ReactElement;
export { DataViewer, formatDataLabel };
export type { DataViewerProps };
