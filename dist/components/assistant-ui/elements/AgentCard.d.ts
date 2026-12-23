import type { JSX } from "react";
import { type ComponentProps } from "react";
export interface IAgentSkill {
    name: string;
    description: string;
}
export declare function AgentCard({ name, description, provider, version, model, endpoint, skills, connected, onConnect, ...props }: IAgentCardProps): JSX.Element;
interface IAgentCardProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "name" | "description" | "provider" | "version" | "model" | "endpoint" | "skills" | "connected" | "onConnect"> {
    name: string;
    description: string;
    provider: string;
    version: string;
    model: string;
    endpoint: string;
    skills: readonly IAgentSkill[];
    connected: boolean;
    onConnect?: () => void;
}
export {};
