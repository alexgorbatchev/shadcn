import type { ComponentProps, ReactElement } from "react";
import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import { Button } from "../Button.js";

type AnalyticsNamedButtonProps = ComponentProps<typeof Button> & { component: string };

/** A Button that is one part of a named component, and reports that component's name instead of its own. */
export function AnalyticsNamedButton({ component, analytics, ...props }: AnalyticsNamedButtonProps): ReactElement {
  const onClick = useAnalyticsCallback(component, analytics, { name: "ui.activate" }, props.onClick);
  return <Button {...props} analytics={false} onClick={onClick} />;
}
