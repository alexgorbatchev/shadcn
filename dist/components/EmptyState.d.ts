import type { ReactElement, ReactNode } from "react";
interface IEmptyStateProps {
    title: ReactNode;
    description: ReactNode;
    children?: ReactNode;
}
export declare function EmptyState({ title, description, children }: IEmptyStateProps): ReactElement;
export {};
