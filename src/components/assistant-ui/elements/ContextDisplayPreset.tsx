import type { ComponentProps, ComponentType, ReactElement } from "react";
import { ContextDisplayRoot, type IContextDisplayRootProps, type IPresetProps } from "./ContextDisplayRoot.js";
import { ContextDisplayTrigger } from "./ContextDisplayTrigger.js";
import { ContextDisplayContent } from "./ContextDisplayContent.js";
import { ContextDisplayValue } from "./ContextDisplayValue.js";

interface IContextDisplayPresetProps extends IPresetProps {
  root?: ComponentType<IContextDisplayRootProps>;
  variant: ComponentProps<typeof ContextDisplayValue>["variant"];
}

export function ContextDisplayPreset({
  root: Root = ContextDisplayRoot,
  variant,
  side,
  ...props
}: IContextDisplayPresetProps): ReactElement {
  return (
    <Root {...props}>
      <ContextDisplayTrigger aria-label="Context usage">
        <ContextDisplayValue variant={variant} />
      </ContextDisplayTrigger>
      <ContextDisplayContent side={side} />
    </Root>
  );
}
