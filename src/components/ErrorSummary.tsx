import { useId, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { CircleAlertIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./Alert.js";
import { Button } from "./Button.js";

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
function ErrorSummary({ title, headingLevel = 2, children, ...props }: IErrorSummaryProps): ReactElement {
  const titleId = useId();
  const Heading = `h${headingLevel}` as const;
  return (
    // A named region, not an alert: focus or the submit that failed brings people here, and reading out every link at
    // once would interrupt them.
    <Alert
      aria-labelledby={titleId}
      data-slot="error-summary"
      data-scroll="none"
      {...props}
      role="region"
      variant="destructive"
    >
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>
        <Heading id={titleId}>{title}</Heading>
      </AlertTitle>
      <AlertDescription>
        <ul className="mt-1 flex flex-col gap-1">{children}</ul>
      </AlertDescription>
    </Alert>
  );
}

interface IErrorSummaryItemProps {
  /** Moves to the problem's field: opens whatever hides it, then focuses it. */
  onSelect: () => void;
  children: ReactNode;
}

/** One problem in an `ErrorSummary`: a link-styled button that goes to its field. */
function ErrorSummaryItem({ onSelect, children }: IErrorSummaryItemProps): ReactElement {
  return (
    <li data-slot="error-summary-item">
      <Button
        type="button"
        variant="link"
        size="inline"
        className="-mx-1 px-1 text-start whitespace-normal underline"
        onClick={onSelect}
      >
        {children}
      </Button>
    </li>
  );
}

export { ErrorSummary, ErrorSummaryItem };
export type { IErrorSummaryProps, IErrorSummaryItemProps };
