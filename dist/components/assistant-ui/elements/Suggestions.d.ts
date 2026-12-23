import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface ISuggestionsProps extends Omit<ComponentProps<"div">, "children"> {
    suggestions: readonly string[];
    selectedSuggestion: string | null;
    cycle: number;
    onSuggestion: (suggestion: string) => void;
    variant?: "pills" | "list";
}
export declare function Suggestions({ suggestions, selectedSuggestion, cycle, onSuggestion, variant, className, ...props }: ISuggestionsProps): JSX.Element;
