import type { ComponentProps, ReactElement } from "react";
import { Spinner } from "../../Spinner.js";

/** A turning icon beside text that already names the running state, so assistive technology hears the state once. */
export function DecorativeSpinner(
  props: Omit<ComponentProps<typeof Spinner>, "aria-hidden" | "aria-label" | "role">,
): ReactElement {
  return <Spinner {...props} aria-hidden="true" aria-label={undefined} role={undefined} />;
}
