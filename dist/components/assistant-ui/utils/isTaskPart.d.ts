interface ITaskPartCandidate {
    readonly type: string;
    readonly messages?: unknown;
}
export declare function isTaskPart(part: ITaskPartCandidate): boolean;
export {};
