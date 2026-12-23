import type { ImageMessagePart } from "@assistant-ui/react";
export declare const dataUriToBlob: (dataUri: string) => Blob | null;
export declare const downloadImagePart: (part: Pick<ImageMessagePart, "image" | "filename">) => void;
export declare const copyImagePart: (part: Pick<ImageMessagePart, "image">) => Promise<void>;
