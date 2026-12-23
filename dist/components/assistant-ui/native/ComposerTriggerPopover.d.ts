import { type ComponentPropsWithoutRef, type FC } from "react";
import { ComposerPrimitive, type DirectiveFormatter, type TriggerItem } from "@assistant-ui/react";
type IconComponent = FC<{
    className?: string;
}>;
type DirectiveBehaviorProps = {
    /** Formatter used to serialize the selected item into composer text. */
    formatter?: DirectiveFormatter | undefined;
    /** Called after the directive text has been inserted into the composer. */
    onInserted?: ((item: TriggerItem) => void) | undefined;
};
type ActionBehaviorProps = {
    /** Formatter used to serialize the audit-trail chip (when `removeOnExecute` is false). */
    formatter?: DirectiveFormatter | undefined;
    /** Invoked with the selected item at the moment of selection. */
    onExecute: (item: TriggerItem) => void;
    /** If `true`, strip the trigger text from the composer after executing. @default false */
    removeOnExecute?: boolean | undefined;
};
type ComposerTriggerPopoverBaseProps = Omit<ComponentPropsWithoutRef<typeof ComposerPrimitive.TriggerPopover>, "children"> & {
    /**
     * Maps icon keys to components. Items look up via `item.metadata?.icon`
     * (string); categories look up via their `id`.
     */
    iconMap?: Record<string, IconComponent>;
    /** Fallback icon when no entry in `iconMap` matches. */
    fallbackIcon?: IconComponent;
    /** Label shown on the back button. @default "Back" */
    backLabel?: string;
    /** Label shown when no categories are available. @default "No items available" */
    emptyCategoriesLabel?: string;
    /** Label shown when no items match. @default "No matching items" */
    emptyItemsLabel?: string;
    /** Label shown while an async adapter is resolving items. @default "Loading…" */
    loadingLabel?: string;
};
type ComposerTriggerPopoverProps = ComposerTriggerPopoverBaseProps & ({
    /** Insert-directive behavior. */
    directive: DirectiveBehaviorProps;
    action?: never;
} | {
    /** Action behavior. */
    action: ActionBehaviorProps;
    directive?: never;
});
export declare const ComposerTriggerPopover: import("react").NamedExoticComponent<ComposerTriggerPopoverProps>;
export {};
