import type { JSX, ComponentProps } from "react";
export type BackgroundState = "running" | "ready" | "failed";
export interface IBackgroundRun {
    id: string;
    title: string;
    state: BackgroundState;
    elapsed: string;
    summary?: string;
}
export declare function BackgroundInbox({ runs, onCollect, ...props }: IBackgroundInboxProps): JSX.Element;
interface IBackgroundInboxProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    runs: readonly IBackgroundRun[];
    onCollect?: (id: string) => void;
}
export {};
