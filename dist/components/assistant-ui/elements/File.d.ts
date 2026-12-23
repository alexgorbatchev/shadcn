import type { ComponentProps, JSX } from "react";
import { type VariantProps } from "class-variance-authority";
import type { FileMessagePartComponent } from "@assistant-ui/react";
declare const fileVariants: (props?: ({
    variant?: "outline" | "ghost" | "muted" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type FileRootProps = Omit<React.ComponentProps<"div">, "className" | "style"> & VariantProps<typeof fileVariants>;
export declare function FileRoot({ variant, size, children, ...props }: FileRootProps): JSX.Element;
interface IFileIconDisplayProps extends Omit<React.ComponentProps<"span">, "className" | "style"> {
    mimeType?: string;
}
export declare function FileIconDisplay({ mimeType, children, ...props }: IFileIconDisplayProps): JSX.Element;
export declare function FileName({ children, ...props }: FileNameProps): JSX.Element;
interface IFileSizeProps extends Omit<React.ComponentProps<"span">, "className" | "style"> {
    bytes: number;
}
export declare function FileSize({ bytes, ...props }: IFileSizeProps): JSX.Element;
interface IFileDownloadProps extends Omit<Omit<React.ComponentProps<"a">, "href">, "className" | "style"> {
    data: string;
    mimeType: string;
    filename?: string;
    sourceType?: "url" | "id";
}
export declare function FileDownload({ data, mimeType, filename, sourceType, children, ...props }: IFileDownloadProps): JSX.Element | null;
export interface IFilePlayerProps extends Omit<Omit<React.ComponentProps<"div">, "children">, "className" | "style"> {
    data: string;
    mimeType: string;
    filename?: string | undefined;
    sourceType?: "url" | "id" | undefined;
}
export declare function FilePlayer({ data, mimeType, filename, sourceType, ...props }: IFilePlayerProps): JSX.Element | null;
export declare function File({ filename, data, mimeType, sourceType }: FilePartProps): JSX.Element;
type FilePartProps = ComponentProps<FileMessagePartComponent>;
type FileNameProps = Omit<React.ComponentProps<"span">, "className" | "style">;
export {};
