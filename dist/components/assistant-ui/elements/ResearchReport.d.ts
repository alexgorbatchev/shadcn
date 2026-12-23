import type { JSX } from "react";
type ResearchReportProps = Omit<ComponentProps<"div">, "children" | "title" | "sections" | "sourcesRead"> & {
    title: string;
    sections: readonly IReportSection[];
    sourcesRead: number;
};
import type { ComponentProps } from "react";
export type SectionState = "pending" | "writing" | "done";
export interface IReportSection {
    id: string;
    heading: string;
    state: SectionState;
    sources: number;
    preview?: string;
}
export declare function ResearchReport({ title, sections, sourcesRead, className, ...props }: ResearchReportProps): JSX.Element;
export {};
