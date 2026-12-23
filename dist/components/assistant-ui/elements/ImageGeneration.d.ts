import { type ComponentProps, type JSX } from "react";
interface IImageGenerationProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    prompt: string;
    generating: boolean;
    image?: string;
    imageAlt?: string;
    onRegenerate?: () => void;
}
export declare function ImageGeneration({ prompt, generating, image, imageAlt, onRegenerate, ...props }: IImageGenerationProps): JSX.Element;
export {};
