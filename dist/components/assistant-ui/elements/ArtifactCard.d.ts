import type { JSX } from "react";
import type { ComponentProps } from "react";
export declare function ArtifactCard({ title, meta, generating, words, ...props }: IArtifactCardProps): JSX.Element;
interface IArtifactCardProps extends Omit<Omit<ComponentProps<"button">, "children" | "title" | "meta" | "generating" | "words">, "className" | "style"> {
    title: string;
    meta: string;
    generating?: boolean;
    words?: number;
}
export {};
