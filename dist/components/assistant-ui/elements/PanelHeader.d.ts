import type { JSX, ReactNode } from "react";
interface IPanelHeaderProps {
    /** Component name reported with the header's activation event. */
    component: string;
    isOpen: boolean;
    /** Omit when there is nothing to open: the header is then plain text. */
    onToggle?: (() => void) | undefined;
    children: ReactNode;
}
/** The first row of a framed panel. It fills the frame's width, so the frame supplies the only border. */
export declare function PanelHeader({ component, isOpen, onToggle, children }: IPanelHeaderProps): JSX.Element;
export {};
