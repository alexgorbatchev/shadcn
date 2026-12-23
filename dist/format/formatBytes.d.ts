import type { ByteOptions } from "./types.js";
/**
 * A size in bytes with at most one decimal, such as "512 B" or "1.5 MB". Returns an empty string for a value that is
 * not a number, and treats a negative one as zero.
 */
export declare function formatBytes(bytes: number, { system }?: ByteOptions): string;
