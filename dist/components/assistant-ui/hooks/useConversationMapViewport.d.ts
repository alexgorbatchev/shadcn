import type { ConversationProjection } from "../conversationMap/types.js";
type ViewportProjection = Pick<ConversationProjection, "turnOf" | "turnKey">;
interface IConversationMapViewport {
    viewportHeight: number;
    activeId: string | undefined;
    visibleIds: readonly string[];
    select: (id: string) => void;
}
export declare function useConversationMapViewport({ turnOf, turnKey }: ViewportProjection): IConversationMapViewport;
export {};
