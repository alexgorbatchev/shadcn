import type { ReactElement } from "react";
import type { IPresetProps } from "./ContextDisplayRoot.js";
import { ContextDisplayPreset } from "./ContextDisplayPreset.js";

export function ContextDisplayText(props: IPresetProps): ReactElement {
  return <ContextDisplayPreset variant="text" {...props} />;
}
