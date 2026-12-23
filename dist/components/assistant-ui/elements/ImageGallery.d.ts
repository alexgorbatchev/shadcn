import type { JSX } from "react";
import { type ComponentProps } from "react";
export interface IGalleryImage {
    id: string;
    src: string;
    alt: string;
    caption?: string | undefined;
    source?: IGalleryImageSource;
}
interface IGalleryImageSource {
    label?: string;
    url?: string;
}
export interface IImageGalleryProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
    images: readonly IGalleryImage[];
    maxVisible?: number | undefined;
    onOpen?: ((id: string) => void) | undefined;
}
export declare function ImageGallery({ images, maxVisible, onOpen, ...props }: IImageGalleryProps): JSX.Element | null;
export {};
