import type { ComponentProps, JSX } from "react";
import { Badge } from "../../Badge.js";
export type DiffViewerFileBadgeProps = Omit<ComponentProps<typeof Badge>, "children"> & {
    filename?: string;
};
export declare function DiffViewerFileBadge({ filename, ...props }: DiffViewerFileBadgeProps): JSX.Element | null;
