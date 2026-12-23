import type { IAnalyticsProps, UIAnalyticsDetail } from "../analytics/types.js";
type AnalyticsCallback<Args extends unknown[]> = (...args: Args) => void;
type AnalyticsDetail<Args extends unknown[]> = UIAnalyticsDetail | ((...args: Args) => UIAnalyticsDetail);
export declare function useAnalyticsCallback<Args extends unknown[]>(component: string, analytics: IAnalyticsProps["analytics"], detail: AnalyticsDetail<NoInfer<Args>>, callback: AnalyticsCallback<Args> | undefined): AnalyticsCallback<Args>;
export {};
