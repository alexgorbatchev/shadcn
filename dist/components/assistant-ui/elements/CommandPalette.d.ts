import type { LucideIcon } from "lucide-react";
import type { JSX, ComponentProps } from "react";
export interface IPaletteCommand {
    id: string;
    label: string;
    icon?: LucideIcon;
    group: string;
    keys: readonly string[];
}
export declare function CommandPalette({ commands, query, activeId, onQueryChange, onActiveChange, onRun, ...props }: ICommandPaletteProps): JSX.Element;
interface ICommandPaletteProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    commands: readonly IPaletteCommand[];
    query: string;
    activeId: string;
    onQueryChange?: (query: string) => void;
    onActiveChange?: (id: string) => void;
    onRun?: (id: string) => void;
}
export {};
