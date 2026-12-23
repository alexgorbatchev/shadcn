import type { JSX } from "react";
import { type ComponentProps } from "react";
export interface IConversationMapEntry {
    id: string;
    title: string;
    preview?: string;
}
export declare function ConversationMap({ entries, activeId, visibleIds, onSelect, side, onKeyDown, ...props }: IConversationMapProps): JSX.Element;
interface IConversationMapProps extends Omit<Omit<ComponentProps<"nav">, "children" | "onSelect">, "className" | "style"> {
    entries: readonly IConversationMapEntry[];
    activeId?: string | undefined;
    visibleIds?: readonly string[] | undefined;
    onSelect?: ((id: string) => void) | undefined;
    side?: "left" | "right";
}
export {};
