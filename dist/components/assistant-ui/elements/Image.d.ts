import { type ComponentProps, type JSX, type PropsWithChildren } from "react";
import { type VariantProps } from "class-variance-authority";
import type { ImageMessagePart, ImageMessagePartComponent } from "@assistant-ui/react";
declare const imageVariants: (props?: ({
    variant?: "outline" | "ghost" | "muted" | null | undefined;
    size?: "default" | "sm" | "lg" | "full" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type ImageRootProps = Omit<ComponentProps<"div">, "className" | "style"> & VariantProps<typeof imageVariants>;
export declare function ImageRoot({ variant, size, children, ...props }: ImageRootProps): JSX.Element;
interface IImagePreviewProps extends Omit<ComponentProps<"img">, "children" | "className" | "style"> {
    ratio?: "auto" | "1:1" | "4:3" | "16:9" | "9:16" | undefined;
    fit?: "cover" | "contain" | undefined;
}
export declare function ImagePreview({ ratio, fit, onLoad, onError, alt, src, ...props }: IImagePreviewProps): JSX.Element;
export interface IImageSourceProps extends Omit<ComponentProps<"div">, "className" | "style"> {
    label?: string | undefined;
    url?: string | undefined;
    iconUrl?: string | undefined;
}
export declare function ImageSource({ label, url, iconUrl, ...props }: IImageSourceProps): JSX.Element | null;
export declare function ImageFilename({ children, ...props }: ImageFilenameProps): JSX.Element | null;
interface IImageZoomOptions {
    src: string;
    alt?: string;
}
type ImageZoomProps = PropsWithChildren<IImageZoomOptions>;
type ImageFilenameProps = Omit<ComponentProps<"span">, "className" | "style">;
export declare function ImageZoom({ src, alt, children }: ImageZoomProps): JSX.Element;
export declare function ImageGenerating(): JSX.Element;
export declare function ImageContentFilterError({ reason }: IImageContentFilterErrorProps): JSX.Element;
export interface IImageActionsProps {
    part: ImageMessagePart;
    onRegenerate?: () => void | Promise<void>;
}
export declare function ImageRegenerateButton({ onRegenerate }: IRegenerateButtonProps): JSX.Element;
export declare function ImageActions({ part, onRegenerate }: IImageActionsProps): JSX.Element;
export declare function Image(props: ImagePartProps): JSX.Element;
interface IImageContentFilterErrorProps {
    reason?: string;
}
interface IRegenerateButtonProps {
    onRegenerate: () => void | Promise<void>;
}
type ImagePartProps = ComponentProps<ImageMessagePartComponent>;
export {};
