import type { JSX } from "react";
type PermissionGrantProps = Omit<ComponentProps<"div">, "children" | "capability" | "requester" | "reach" | "scope" | "onGrant"> & {
    capability: string;
    requester: string;
    reach: readonly string[];
    scope: GrantScope | "pending";
    onGrant?: (scope: GrantScope) => void;
};
import type { ComponentProps } from "react";
export type GrantScope = "session" | "always" | "denied";
export declare function PermissionGrant({ capability, requester, reach, scope, onGrant, className, ...props }: PermissionGrantProps): JSX.Element;
export {};
