import { type JSX } from "react";
import type { ITerminalFragment } from "../utils/parseTerminalLine.js";
interface ITerminalAnsiFragmentProps {
    fragment: ITerminalFragment;
}
export declare function TerminalAnsiFragment({ fragment }: ITerminalAnsiFragmentProps): JSX.Element;
export {};
