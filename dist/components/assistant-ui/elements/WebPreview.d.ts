import type { ReactNode } from "react";
import type { JSX } from "react";
type WebPreviewProps = Omit<ComponentProps<"div">, "origin" | "loading" | "children" | "onReload" | "onOpenExternal"> & {
    origin: string;
    loading: boolean;
    children: ReactNode;
    onReload?: () => void;
    onOpenExternal?: () => void;
};
import type { ComponentProps } from "react";
/**
 * Chrome around a preview: a URL bar, reload, and open-in-new. It renders
 * `children` as given and enforces no isolation of its own, so the caller is
 * responsible for passing an already-sandboxed frame.
 */
export declare function WebPreview({ origin, loading, children, onReload, onOpenExternal, className, ...props }: WebPreviewProps): JSX.Element;
export {};
