import type { ReactElement } from "react";
import { ContextDisplayRoot, type IContextDisplayRootProps } from "./ContextDisplayRoot.js";
import { ContextDisplayTrigger } from "../elements/ContextDisplayTrigger.js";
import { ContextDisplayContent } from "../elements/ContextDisplayContent.js";
import { ContextDisplayRing } from "./ContextDisplayRing.js";
import { ContextDisplayBar } from "./ContextDisplayBar.js";
import { ContextDisplayText } from "./ContextDisplayText.js";
export declare const ContextDisplay: ((props: IContextDisplayRootProps) => ReactElement) & {
    Root: typeof ContextDisplayRoot;
    Trigger: typeof ContextDisplayTrigger;
    Content: typeof ContextDisplayContent;
    Ring: typeof ContextDisplayRing;
    Bar: typeof ContextDisplayBar;
    Text: typeof ContextDisplayText;
};
