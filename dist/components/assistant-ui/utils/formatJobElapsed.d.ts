interface IJobElapsed {
    dateTime: string;
    label: string;
}
export declare function formatJobElapsed(elapsedMs: number): IJobElapsed;
export {};
