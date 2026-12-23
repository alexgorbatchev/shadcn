import type { JSX } from "react";
type PromptLibraryProps = Omit<ComponentProps<"div">, "children" | "prompts" | "query" | "selectedId" | "onQueryChange" | "onSelect" | "onInsert"> & {
    prompts: readonly ISavedPrompt[];
    query: string;
    selectedId: string;
    onQueryChange?: (query: string) => void;
    onSelect?: (id: string) => void;
    onInsert?: (id: string) => void;
};
import { type ComponentProps } from "react";
export interface ISavedPrompt {
    id: string;
    name: string;
    body: string;
    variables: readonly string[];
}
export declare function PromptLibrary({ prompts, query, selectedId, onQueryChange, onSelect, onInsert, className, ...props }: PromptLibraryProps): JSX.Element;
export {};
