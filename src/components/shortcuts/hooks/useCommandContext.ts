import { use } from "react";
import { CommandContext, type ICommandContext } from "../CommandContext.js";

export function useCommandContext(): ICommandContext {
  const context = use(CommandContext);
  if (!context) throw new Error("Command components and hooks require CommandProvider.");
  return context;
}
