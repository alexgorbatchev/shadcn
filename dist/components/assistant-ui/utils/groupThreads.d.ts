import type { IThreadListGroups, ThreadSummary } from "../threadList/types.js";
export declare function groupThreads(threadIds: readonly string[], threadItems: readonly ThreadSummary[], searchQuery: string, startOfToday: number | undefined): IThreadListGroups;
