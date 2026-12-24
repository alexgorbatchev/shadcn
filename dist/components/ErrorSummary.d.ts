import { type ComponentProps, type ReactElement, type ReactNode } from "react";
import { Alert } from "./Alert.js";
interface IErrorSummaryProps extends Omit<ComponentProps<typeof Alert>, "title" | "variant" | "role"> {
    /** Names what is missing, such as "3 answers needed". */
    title: ReactNode;
    /** The heading level of the title within the page. */
    headingLevel?: 2 | 3 | 4;
}
/**
 * The list of problems that stop a form from completing, at the top of the form: a destructive `Alert` with a heading,
 * then one link per problem that takes the person to its field.
 */
declare function ErrorSummary({ title, headingLevel, children, ...props }: IErrorSummaryProps): ReactElement;
interface IErrorSummaryItemProps {
    /** Moves to the problem's field: opens whatever hides it, then focuses it. */
    onSelect: () => void;
    children: ReactNode;
}
/** One problem in an `ErrorSummary`: a link-styled button that goes to its field. */
declare function ErrorSummaryItem({ onSelect, children }: IErrorSummaryItemProps): ReactElement;
export { ErrorSummary, ErrorSummaryItem };
export type { IErrorSummaryProps, IErrorSummaryItemProps };
