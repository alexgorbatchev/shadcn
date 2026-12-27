import type { ReactElement } from "react";
import type { IPresetProps } from "./ContextDisplayRoot.js";
import { ContextDisplayPreset } from "./ContextDisplayPreset.js";

export function ContextDisplayBar(props: IPresetProps): ReactElement {
  return <ContextDisplayPreset variant="bar" {...props} />;
}
