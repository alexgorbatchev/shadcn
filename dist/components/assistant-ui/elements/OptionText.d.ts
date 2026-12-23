import type { JSX } from "react";
import type { IOptionListOption } from "./types.js";
interface IOptionTextProps {
    option: IOptionListOption;
    isPadded?: boolean;
}
export declare function OptionText({ option, isPadded }: IOptionTextProps): JSX.Element;
export {};
