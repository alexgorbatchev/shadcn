import type { IAnalyticsProps } from "../analytics/types.js";
import { type ReactElement } from "react";
interface IImagePickerProps extends IAnalyticsProps {
    src?: string;
    file?: File | null;
    label: string;
    disabled?: boolean;
    onFileChange: (file: File) => void;
    onClear: () => void;
}
export declare function ImagePicker({ analytics, src, file, label, disabled, onFileChange, onClear, }: IImagePickerProps): ReactElement;
export {};
