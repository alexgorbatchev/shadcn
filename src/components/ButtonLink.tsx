import type { IAnalyticsProps } from "../analytics/types.js";
import { useLinkAnalyticsCallback } from "../hooks/useLinkAnalyticsCallback.js";
import type { Density, IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import type { VariantProps } from "class-variance-authority";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { buttonVariants } from "./Button.js";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

type ButtonLinkState = { slot: "button-link"; density?: Density };
type ButtonLinkProps = IAnalyticsProps &
  useRender.ComponentProps<"a", ButtonLinkState> &
  VariantProps<typeof buttonVariants> &
  IDensityProps;

function ButtonLink({
  analytics,
  density,
  className,
  variant = "default",
  size = "default",
  align = "center",
  truncate = false,
  fullWidth = false,
  render,
  children,
  ...props
}: ButtonLinkProps): ReactElement {
  const onClick = useLinkAnalyticsCallback("ButtonLink", analytics, props.onClick, render !== undefined);
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(buttonVariants({ variant, size, align, truncate, fullWidth }), className),
        children: truncate ? (
          <span className="min-w-0 truncate">{children}</span>
        ) : size === "inline" ? (
          children
        ) : (
          wrapControlText(children)
        ),
      },
      { ...props, onClick },
    ),
    render,
    state: {
      slot: "button-link",
      density,
    },
  });
}

export { ButtonLink };
