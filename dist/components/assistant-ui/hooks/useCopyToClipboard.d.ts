import { type UseCopyOptions } from "../../../hooks/useCopy.js";
export type UseCopyToClipboardOptions = UseCopyOptions;
interface IClipboardCopy {
    isCopied: boolean;
    copyToClipboard: (value: string) => void;
}
export declare function useCopyToClipboard(options?: UseCopyToClipboardOptions): IClipboardCopy;
export {};
