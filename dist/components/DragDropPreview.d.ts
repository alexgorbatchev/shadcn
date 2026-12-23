import type { ReactElement } from "react";
interface IDragDropPreviewProps {
    labels: readonly string[];
    maxItems?: number;
}
export declare function DragDropPreview({ labels, maxItems }: IDragDropPreviewProps): ReactElement;
export {};
