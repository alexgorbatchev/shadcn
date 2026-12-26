import type { JSX } from "react";
import type { IOptionListOption } from "./types.js";
interface IOptionTextProps {
    option: IOptionListOption;
    isPadded?: boolean;
    isReadOnly?: boolean;
}
export declare function OptionText({ option, isPadded, isReadOnly }: IOptionTextProps): JSX.Element;
export {};
