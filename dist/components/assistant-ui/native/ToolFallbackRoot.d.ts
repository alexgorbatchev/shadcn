import type { ReactElement } from "react";
import { type ComponentProps } from "react";
import { type ToolCallMessagePart, type ToolCallMessagePartStatus, type ToolCallMessagePartComponent } from "@assistant-ui/react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../Collapsible.js";
type ToolFallbackTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
    toolName: string;
    status?: ToolCallMessagePartStatus;
    responseDeliveryStatus?: ToolCallMessagePart["responseDeliveryStatus"];
};
type ToolFallbackArgsProps = ComponentProps<"div"> & {
    argsText?: string;
};
type ToolFallbackResultProps = ComponentProps<"div"> & {
    result?: unknown;
};
type ToolFallbackErrorProps = ComponentProps<"div"> & {
    status?: ToolCallMessagePartStatus;
};
export type ToolFallbackRootProps = Omit<ComponentProps<typeof Collapsible>, "open" | "onOpenChange"> & {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultOpen?: boolean;
};
export declare function ToolFallbackRoot({ open: controlledOpen, onOpenChange: controlledOnOpenChange, defaultOpen, children, ...props }: ToolFallbackRootProps): import("react").JSX.Element;
export declare function ToolFallbackTrigger({ toolName, status, responseDeliveryStatus, ...props }: ToolFallbackTriggerProps): import("react").JSX.Element;
export declare function ToolFallbackContent({ children, ...props }: ComponentProps<typeof CollapsibleContent>): import("react").JSX.Element;
export declare function ToolFallbackArgs({ argsText, className, ...props }: ToolFallbackArgsProps): import("react").JSX.Element | null;
export declare const formatUnknownValue: (value: unknown, space?: number) => string;
export declare function ToolFallbackResult({ result, className, ...props }: ToolFallbackResultProps): import("react").JSX.Element | null;
export declare function ToolFallbackError({ status, className, ...props }: ToolFallbackErrorProps): import("react").JSX.Element | null;
export declare const offersInterruptAction: (status: ToolCallMessagePartStatus | undefined, approval: ToolCallMessagePart["approval"], interrupt: ToolCallMessagePart["interrupt"]) => boolean;
export declare const ToolFallbackApproval: import("react").ForwardRefExoticComponent<Omit<import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & Partial<Pick<ToolCallMessagePart<import("assistant-stream/utils").ReadonlyJSONObject, unknown> & {
    readonly status: import("@assistant-ui/react").MessagePartStatus | ToolCallMessagePartStatus;
} & ToolCallMessagePart<any, unknown> & {
    addResult: (result: unknown) => void;
    resume: (payload: unknown) => void;
    respondToApproval: (response: import("@assistant-ui/react").ToolApprovalResponse) => Promise<void>;
    unstable_recordInteraction?: ((input: import("@assistant-ui/core").Unstable_ToolInteractionInput) => Promise<void>) | undefined;
}, "status" | "addResult" | "resume" | "respondToApproval">> & {
    interrupt?: ToolCallMessagePart["interrupt"];
    approval?: ToolCallMessagePart["approval"];
} & import("react").RefAttributes<HTMLDivElement>>;
export declare const ToolFallback: import("react").NamedExoticComponent<ToolCallMessagePart<import("assistant-stream/utils").ReadonlyJSONObject, unknown> & {
    readonly status: import("@assistant-ui/react").MessagePartStatus | ToolCallMessagePartStatus;
} & ToolCallMessagePart<any, any> & {
    addResult: (result: any) => void;
    resume: (payload: unknown) => void;
    respondToApproval: (response: import("@assistant-ui/react").ToolApprovalResponse) => Promise<void>;
    unstable_recordInteraction?: ((input: import("@assistant-ui/core").Unstable_ToolInteractionInput) => Promise<void>) | undefined;
}> & {
    readonly type: ({ toolName, argsText, result, status, responseDeliveryStatus, addResult, resume, interrupt, approval, respondToApproval, }: ComponentProps<ToolCallMessagePartComponent>) => ReactElement;
} & {
    Root: typeof ToolFallbackRoot;
    Trigger: typeof ToolFallbackTrigger;
    Content: typeof ToolFallbackContent;
    Args: typeof ToolFallbackArgs;
    Result: typeof ToolFallbackResult;
    Error: typeof ToolFallbackError;
    Approval: import("react").ForwardRefExoticComponent<Omit<import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & Partial<Pick<ToolCallMessagePart<import("assistant-stream/utils").ReadonlyJSONObject, unknown> & {
        readonly status: import("@assistant-ui/react").MessagePartStatus | ToolCallMessagePartStatus;
    } & ToolCallMessagePart<any, unknown> & {
        addResult: (result: unknown) => void;
        resume: (payload: unknown) => void;
        respondToApproval: (response: import("@assistant-ui/react").ToolApprovalResponse) => Promise<void>;
        unstable_recordInteraction?: ((input: import("@assistant-ui/core").Unstable_ToolInteractionInput) => Promise<void>) | undefined;
    }, "status" | "addResult" | "resume" | "respondToApproval">> & {
        interrupt?: ToolCallMessagePart["interrupt"];
        approval?: ToolCallMessagePart["approval"];
    } & import("react").RefAttributes<HTMLDivElement>>;
};
export {};
