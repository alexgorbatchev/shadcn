import type { JSX } from "react";
import { type ComponentProps } from "react";
export interface ILinkPreviewProps extends Omit<Omit<ComponentProps<"article">, "children" | "title">, "className" | "style"> {
    href: string;
    title?: string | undefined;
    description?: string | undefined;
    image?: string | undefined;
    imageAlt?: string | undefined;
    siteName?: string | undefined;
    favicon?: string | undefined;
    layout?: "card" | "compact" | undefined;
}
export declare function LinkPreview({ href, title, description, image, imageAlt, siteName, favicon, layout, ...props }: ILinkPreviewProps): JSX.Element;
