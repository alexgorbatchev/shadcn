import type { JSX } from "react";
type TodoListProps = Omit<ComponentProps<"div">, "children" | "items" | "revision" | "title"> & {
    items: readonly ITodoItem[];
    revision?: number | undefined;
    title?: string | undefined;
    description?: string | undefined;
    maxVisible?: number | undefined;
};
import { type ComponentProps } from "react";
export type TodoStatus = "pending" | "active" | "done" | "failed" | "cancelled";
export interface ITodoItem {
    id: string;
    text: string;
    status: TodoStatus;
    description?: string | undefined;
    reason?: string | undefined;
}
export declare function TodoList({ items, revision, title, description, maxVisible, className, ...props }: TodoListProps): JSX.Element | null;
export {};
