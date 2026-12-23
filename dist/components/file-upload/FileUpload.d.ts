import type { IAnalyticsProps } from "../../analytics/types.js";
import { type ReactElement, type ReactNode } from "react";
import { type DropzoneOptions } from "react-dropzone";
import type { IDensityProps } from "../../density/types.js";
type FileUploadProps = IAnalyticsProps & IDensityProps & Pick<DropzoneOptions, "accept" | "maxSize" | "minSize" | "maxFiles" | "multiple" | "disabled" | "validator" | "onDrop" | "onDropRejected" | "onError"> & {
    label: string;
    description?: ReactNode;
    children?: ReactNode;
    name?: string;
};
/** Native file selection and validation. Consumers own storage and upload requests. */
declare function FileUpload({ analytics, label, description, children, name, density, ...options }: FileUploadProps): ReactElement;
export { FileUpload };
export type { FileUploadProps };
export type { FileRejection, FileError, DropEvent, Accept } from "react-dropzone";
