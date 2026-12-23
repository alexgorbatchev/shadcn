import { type ComponentProps, type ReactElement, type ReactNode } from "react";
/** A list of a document's parts, each a button that goes to its part, grouped into titled sections. */
declare function Outline({ className, ...props }: ComponentProps<"div">): ReactElement;
interface IOutlineSectionProps {
    title: ReactNode;
    /** A short summary beside the title, such as "3 of 4 answered". */
    meta?: ReactNode;
    children: ReactNode;
}
/** A titled group of `OutlineItem`s, named by its title. */
declare function OutlineSection({ title, meta, children }: IOutlineSectionProps): ReactElement;
interface IOutlineItemProps {
    label: ReactNode;
    /** The part's state, such as "Not answered". */
    state?: ReactNode;
    onSelect: () => void;
}
/** One part in an `OutlineSection`: a button with the part's name and state that goes to it. */
declare function OutlineItem({ label, state, onSelect }: IOutlineItemProps): ReactElement;
export { Outline, OutlineSection, OutlineItem };
