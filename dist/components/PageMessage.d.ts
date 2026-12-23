import { type ReactElement, type ReactNode } from "react";
interface IPageMessageProps {
    title: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
}
/** A full-page message for unavailable, empty, or disconnected application screens. */
export declare function PageMessage({ title, description, children }: IPageMessageProps): ReactElement;
export {};
