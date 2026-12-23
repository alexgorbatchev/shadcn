/**
 * Token counts as the elements print them: `950`, `48.2k`, `912.5M`.
 */
/**
 * `tokens` to one decimal in the first unit that keeps it under a thousand, so
 * `999_950` reads `1M` rather than `1000k`.
 */
export declare function formatTokenCount(tokens: number): string;
