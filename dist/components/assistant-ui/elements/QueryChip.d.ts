import type { JSX, ReactNode } from "react";
interface IQueryChipProps {
    icon: ReactNode;
    children: string;
}
/** The query a search ran with, its icon on the first line however long the query is. */
export declare function QueryChip({ icon, children }: IQueryChipProps): JSX.Element;
export {};
