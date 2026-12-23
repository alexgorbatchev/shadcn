import type { ComponentProps, JSX } from "react";
import type { SyntaxHighlighterProps } from "@assistant-ui/react-markdown";
import type { VariantProps } from "class-variance-authority";
import type { IDiffViewerInputFile } from "../utils/diffViewer/types.js";
import { diffViewerVariants } from "../utils/diffViewer/constants.js";
export type DiffViewerProps = Omit<ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & Partial<SyntaxHighlighterProps> & VariantProps<typeof diffViewerVariants> & {
    patch?: string | undefined;
    oldFile?: IDiffViewerInputFile | undefined;
    newFile?: IDiffViewerInputFile | undefined;
    viewMode?: "split" | "unified" | undefined;
    showLineNumbers?: boolean | undefined;
    showIcon?: boolean | undefined;
    showStats?: boolean | undefined;
    copyable?: boolean | undefined;
    maxCollapsedLines?: number | undefined;
    className?: string | undefined;
};
export declare function DiffViewer({ code, patch, oldFile, newFile, viewMode, showLineNumbers, showIcon, showStats, copyable, maxCollapsedLines, variant, size, className, components: _components, language: _language, node: _node, ...props }: DiffViewerProps): JSX.Element;
