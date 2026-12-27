import { createContext } from "react";

/** The direction of the enclosing `ButtonGroup`, across which its separators run. */
export const ButtonGroupOrientationContext = createContext<"horizontal" | "vertical">("horizontal");
