import { type RefObject } from "react";
interface IMediaDurationResult {
    duration: number | undefined;
    setDurationFromMetadata: (duration: number) => void;
}
export declare function useMediaDuration(mediaRef: RefObject<HTMLMediaElement | null>, src: string, durationMs?: number | undefined): IMediaDurationResult;
export {};
