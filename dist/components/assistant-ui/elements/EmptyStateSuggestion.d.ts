import type { ComponentProps, JSX } from "react";
import { Button } from "../../Button.js";
interface IEmptyStateSuggestionProps extends Omit<ComponentProps<typeof Button>, "variant"> {
    index?: number;
}
export declare function EmptyStateSuggestion({ index, ...props }: IEmptyStateSuggestionProps): JSX.Element;
export {};
