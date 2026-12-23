import type { IAnalyticsProps, UIAnalyticsDetail } from "../analytics/types.js";
type TrackAnalytics = (detail: UIAnalyticsDetail, source?: Event) => void;
export declare function useAnalytics(component: string, analytics?: IAnalyticsProps["analytics"]): TrackAnalytics;
export {};
