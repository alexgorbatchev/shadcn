/** Only inspect event metadata; never serialize callback arguments or DOM content. */
export declare function analyticsSource(value: unknown): Event | undefined;
export declare function isAnalyticsCanceled(value: unknown): boolean;
export declare function isAnalyticsProgrammatic(value: unknown): boolean;
