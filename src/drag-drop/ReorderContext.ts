import { createContext } from "react";
import type { IReorderContext } from "./types.js";

export const ReorderContext = createContext<IReorderContext | null>(null);
