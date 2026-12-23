import { type ComponentProps, type JSX } from "react";
export interface IVideoPlayerProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
    src: string;
    poster?: string | undefined;
    title?: string | undefined;
    ratio?: "16:9" | "4:3" | "1:1" | "9:16" | "auto" | undefined;
    durationMs?: number | undefined;
}
export declare function VideoPlayer({ src, poster, title, ratio, durationMs, ...props }: IVideoPlayerProps): JSX.Element;
