import type { ReactElement } from "react";
import type { IPresetProps } from "../elements/ContextDisplayRoot.js";
import { ContextDisplayPreset } from "../elements/ContextDisplayPreset.js";
import { ContextDisplayRoot } from "./ContextDisplayRoot.js";

export function ContextDisplayRing(props: Omit<IPresetProps, "resetKey">): ReactElement {
  return <ContextDisplayPreset variant="ring" root={ContextDisplayRoot} {...props} />;
}
