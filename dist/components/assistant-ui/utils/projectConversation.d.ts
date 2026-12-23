import type { ThreadMessage } from "@assistant-ui/react";
import type { ConversationProjection } from "../conversationMap/types.js";
export declare const projectConversation: (messages: readonly ThreadMessage[], previous: ConversationProjection | undefined) => ConversationProjection;
