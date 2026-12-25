import { AnalyticsNamedButton } from "../../analytics/AnalyticsNamedButton.js";
import { DecorativeSpinner } from "../elements/DecorativeSpinner.js";
import { AnalyticsLink } from "../../analytics/AnalyticsLink.js";
import { OptionSelect } from "../../OptionSelect.js";
import type { PropsWithChildren, ReactElement } from "react";
import { type ComponentProps, type ReactNode } from "react";
import { type FC, useId, useLayoutEffect, useState, isValidElement } from "react";
import { useAuiState } from "@assistant-ui/store";
import {
  McpAddFormPrimitive,
  McpManagerPrimitive,
  McpServerPrimitive,
  type MCPConnectionState,
} from "@assistant-ui/react-mcp";
import {
  KeyRoundIcon,
  PlugIcon,
  PlugZapIcon,
  PlusIcon,
  ServerIcon,
  ShieldAlertIcon,
  Trash2Icon,
  UnplugIcon,
  XIcon,
} from "lucide-react";
import { Badge } from "../../Badge.js";
import { Button, buttonVariants } from "../../Button.js";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../Dialog.js";
import { Input } from "../../Input.js";
import { Label } from "../../Label.js";
import { Separator } from "../../Separator.js";
import { RowIcon } from "../elements/RowIcon.js";
import { STATUS_LABEL } from "../utils/mcpConfigState.js";
import { useCustomServersSection } from "../hooks/useCustomServersSection.js";
import { useServerActionFocus } from "../hooks/useServerActionFocus.js";
import { useServerAnnouncement } from "../hooks/useServerAnnouncement.js";
import { cn } from "../../../utils/cn.js";

type AddServerFormContract = {
  onClose: () => void;
};

type FormRowContract = {
  label: string;
  htmlFor: string;
  children: ReactNode;
};

export namespace McpConfigDialog {
  export type Props = {
    /** Trigger element. Defaults to a ghost button with a plug icon. */
    children?: ReactNode;
  };
}
/**
 * Drop-in MCP server configuration dialog. Lists app-defined connectors and
 * user-added custom servers, with inline auth controls and an add form.
 *
 * Mount the manager once at the root of your app, on the runtime provider
 * itself:
 * ```tsx
 * const config = AuiConfig({ mcp: McpManagerResource({ connectors }) });
 *
 * <AssistantRuntimeProvider runtime={runtime} config={config}>
 *   {children}
 * </AssistantRuntimeProvider>;
 * ```
 * then render `<McpConfigDialog />` anywhere inside it.
 */
export function McpConfigDialog({ children }: McpConfigDialog.Props): ReactElement {
  return (
    <Dialog>
      <DialogTrigger render={isValidElement(children) ? children : <Button variant="ghost" />}>
        {isValidElement(children)
          ? undefined
          : (children ?? (
              <>
                <PlugIcon aria-hidden="true" data-icon="inline-start" />
                MCP servers
              </>
            ))}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>MCP servers</DialogTitle>
          <DialogDescription>
            Connect to Model Context Protocol servers to expose their tools to this assistant.
          </DialogDescription>
        </DialogHeader>
        <McpManagerPrimitive.Root>
          <div className="flex flex-col gap-4">
            <ConnectorsSection />
            <CustomServersSection />
          </div>
        </McpManagerPrimitive.Root>
      </DialogContent>
    </Dialog>
  );
}
McpConfigDialog.displayName = "McpConfigDialog";
const MCP_AUTH_OPTIONS = [
  { value: "oauth", label: "OAuth" },
  { value: "bearer", label: "Bearer token" },
  { value: "none", label: "None" },
];

interface McpAuthSelectProps {
  id?: string;
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
}

// AuthSelect's `asChild` slot supplies these; its handler reads only `target.value`.
function McpAuthSelect({ id, value, onChange }: McpAuthSelectProps): ReactElement {
  return (
    <OptionSelect
      id={id}
      width="full"
      value={value}
      options={MCP_AUTH_OPTIONS}
      onValueChange={(next) => onChange?.({ target: { value: next } })}
    />
  );
}

type McpTextFieldProps = ComponentProps<typeof Input> & {
  /** Called while this field shows the form's error, and again when it stops. */
  onInvalidChange: (isInvalid: boolean) => void;
};

/**
 * The control inside a form primitive's `asChild` slot. The primitive marks the field its error belongs to with
 * `aria-invalid` and points `aria-describedby` at the message, so the message is drawn under that field.
 */
function McpTextField({ onInvalidChange, ...props }: McpTextFieldProps): ReactElement {
  const isInvalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
  useLayoutEffect(() => {
    if (!isInvalid) return undefined;
    onInvalidChange(true);
    return () => onInvalidChange(false);
  }, [isInvalid, onInvalidChange]);
  return (
    <>
      <Input {...props} />
      {isInvalid && <McpAddFormPrimitive.Error className="text-sm text-destructive" />}
    </>
  );
}

const ConnectorsSection: FC = () => {
  const hasConnectors = useAuiState((s) => s.mcp.connectors.length > 0);
  if (!hasConnectors) return null;
  return (
    <>
      <section className="aui-mcp-connectors flex flex-col gap-2">
        <SectionTitle>Connectors</SectionTitle>
        <div className="flex flex-col gap-2">
          <McpManagerPrimitive.Connectors>{() => <ServerCard />}</McpManagerPrimitive.Connectors>
        </div>
      </section>
      <Separator />
    </>
  );
};
const CustomServersSection: FC = () => {
  const { showForm, listRef, addTriggerRef, onListFocus, openForm, closeForm } = useCustomServersSection();
  return (
    <section className="aui-mcp-custom-servers flex flex-col gap-2">
      <SectionTitle>Custom servers</SectionTitle>
      <div ref={listRef} className="flex flex-col gap-2" onFocus={(e) => onListFocus(e.currentTarget, e.target)}>
        <McpManagerPrimitive.CustomServers>{() => <ServerCard />}</McpManagerPrimitive.CustomServers>
      </div>
      {!showForm && (
        <McpManagerPrimitive.AddCustomTrigger ref={addTriggerRef} onClick={openForm} asChild>
          <AnalyticsNamedButton component="CustomServersSection" type="button" className="aui-mcp-add-trigger">
            <PlusIcon aria-hidden="true" data-icon="inline-start" />
            Add server
          </AnalyticsNamedButton>
        </McpManagerPrimitive.AddCustomTrigger>
      )}
      {showForm && <AddServerForm onClose={closeForm} />}
    </section>
  );
};
const SectionTitle: FC<PropsWithChildren> = ({ children }) => (
  <h3 className="text-muted-foreground text-sm font-medium tracking-wide uppercase">{children}</h3>
);
const ServerCard: FC = () => {
  return (
    <McpServerPrimitive.Root asChild>
      <div
        className={cn(
          "aui-mcp-server-card flex flex-col gap-2 rounded-md border p-3",
          "data-[connection-state=error]:border-destructive/40",
        )}
      >
        <div className="flex items-center gap-3">
          <ServerAvatar />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">
              <McpServerPrimitive.Name />
            </span>
            <StatusLine />
          </div>
          <div className="flex items-center gap-2">
            <ServerActions />
            <McpServerPrimitive.RemoveButton asChild>
              <Button variant="ghost" size="icon" aria-label="Remove">
                <Trash2Icon aria-hidden="true" />
              </Button>
            </McpServerPrimitive.RemoveButton>
          </div>
        </div>
        <ServerError />
        <ServerAnnouncement />
      </div>
    </McpServerPrimitive.Root>
  );
};
const ServerAvatar: FC = () => {
  const icon = useAuiState((s) => s.mcpServer.icon ?? null);
  const name = useAuiState((s) => s.mcpServer.name);
  return (
    <div className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md border">
      {icon ? (
        <img src={icon} alt={name} className="size-full object-cover" />
      ) : (
        <ServerIcon aria-hidden="true" className="size-4 shrink-0" />
      )}
    </div>
  );
};
const STATUS_BADGE: Record<MCPConnectionState, Partial<Pick<ComponentProps<typeof Badge>, "variant" | "tone">>> = {
  connected: { variant: "success" },
  connecting: { variant: "outline" },
  authRequired: { variant: "outline", tone: "warning" },
  authPending: { variant: "outline", tone: "warning" },
  error: { variant: "destructive" },
  disconnected: { variant: "outline" },
};
const StatusLine: FC = () => {
  const status = useAuiState((s) => s.mcpServer.connectionState);
  const label = STATUS_LABEL[status];
  return (
    <div className="text-muted-foreground flex items-center gap-1.5 text-sm">
      <Badge {...STATUS_BADGE[status]}>
        {status === "connecting" && <DecorativeSpinner />}
        {label}
      </Badge>
    </div>
  );
};
const ServerAnnouncement: FC = () => {
  const announcement = useServerAnnouncement();
  return (
    <div role="status" className="sr-only">
      {announcement}
    </div>
  );
};
const ServerError: FC = () => {
  const message = useAuiState((s) => s.mcpServer.lastError?.message ?? null);
  if (!message) return null;
  return (
    <div className="border-destructive/40 bg-destructive/5 text-destructive flex items-start gap-2 rounded-md border px-2 py-1.5 text-sm">
      <RowIcon>
        <ShieldAlertIcon aria-hidden="true" className="size-3.5" />
      </RowIcon>
      <span className="min-w-0 break-words">{message}</span>
    </div>
  );
};
const ServerActions: FC = () => {
  const { actionRef, onActionFocus } = useServerActionFocus();
  return (
    <div className="flex flex-wrap gap-2" onFocus={(e) => onActionFocus(e.target)}>
      <McpServerPrimitive.ConnectButton ref={actionRef} asChild>
        <AnalyticsNamedButton component="ServerActions" type="button" size="sm" className="aui-mcp-server-connect">
          <PlugZapIcon aria-hidden="true" data-icon="inline-start" />
          Connect
        </AnalyticsNamedButton>
      </McpServerPrimitive.ConnectButton>
      <McpServerPrimitive.OAuthLink asChild>
        <AnalyticsLink
          component="ServerActions"
          className={cn(buttonVariants({ size: "sm" }), "aui-mcp-server-authorize")}
        >
          <KeyRoundIcon aria-hidden="true" data-icon="inline-start" />
          Authorize
        </AnalyticsLink>
      </McpServerPrimitive.OAuthLink>
      <McpServerPrimitive.DisconnectButton ref={actionRef} asChild>
        <AnalyticsNamedButton component="ServerActions" type="button" size="sm" className="aui-mcp-server-disconnect">
          <UnplugIcon aria-hidden="true" data-icon="inline-start" />
          Disconnect
        </AnalyticsNamedButton>
      </McpServerPrimitive.DisconnectButton>
    </div>
  );
};
const AddServerForm: FC<AddServerFormContract> = ({ onClose }) => {
  const formId = useId();
  const [hasFieldError, setHasFieldError] = useState(false);
  const fieldIds = {
    name: `${formId}-name`,
    url: `${formId}-url`,
    auth: `${formId}-auth`,
    bearerToken: `${formId}-bearer-token`,
    scopes: `${formId}-scopes`,
  };
  return (
    <McpAddFormPrimitive.Root onSubmitted={onClose} onCancel={onClose}>
      <div className="aui-mcp-add-form flex flex-col gap-3 rounded-md border p-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium">New server</h4>
          <McpAddFormPrimitive.Cancel asChild>
            <Button type="button" variant="outline" size="icon" hitArea="large" aria-label="Close form">
              <XIcon aria-hidden="true" />
            </Button>
          </McpAddFormPrimitive.Cancel>
        </div>
        <FormRow label="Name" htmlFor={fieldIds.name}>
          <McpAddFormPrimitive.NameField autoFocus id={fieldIds.name} asChild>
            <McpTextField placeholder="My MCP server" onInvalidChange={setHasFieldError} />
          </McpAddFormPrimitive.NameField>
        </FormRow>
        <FormRow label="URL" htmlFor={fieldIds.url}>
          <McpAddFormPrimitive.UrlField id={fieldIds.url} asChild>
            <McpTextField placeholder="https://example.com/mcp" onInvalidChange={setHasFieldError} />
          </McpAddFormPrimitive.UrlField>
        </FormRow>
        <FormRow label="Auth" htmlFor={fieldIds.auth}>
          <McpAddFormPrimitive.AuthSelect id={fieldIds.auth} asChild>
            <McpAuthSelect />
          </McpAddFormPrimitive.AuthSelect>
        </FormRow>
        <McpAddFormPrimitive.AuthFields>
          {({ authType }) =>
            authType === "bearer" ? (
              <FormRow label="Bearer token" htmlFor={fieldIds.bearerToken}>
                <McpAddFormPrimitive.BearerTokenField id={fieldIds.bearerToken} asChild>
                  <McpTextField onInvalidChange={setHasFieldError} />
                </McpAddFormPrimitive.BearerTokenField>
              </FormRow>
            ) : authType === "oauth" ? (
              <FormRow label="OAuth scopes (optional)" htmlFor={fieldIds.scopes}>
                <McpAddFormPrimitive.ScopesField id={fieldIds.scopes} placeholder="Space-separated" asChild>
                  <Input />
                </McpAddFormPrimitive.ScopesField>
              </FormRow>
            ) : null
          }
        </McpAddFormPrimitive.AuthFields>
        {!hasFieldError && <McpAddFormPrimitive.Error className="text-destructive text-sm" />}
        <div className="flex justify-end gap-2">
          <McpAddFormPrimitive.Cancel asChild>
            <Button type="button" variant="outline">
              <XIcon aria-hidden="true" data-icon="inline-start" />
              Cancel
            </Button>
          </McpAddFormPrimitive.Cancel>
          <McpAddFormPrimitive.Submit asChild>
            <Button type="submit">
              <PlusIcon aria-hidden="true" data-icon="inline-start" />
              Add server
            </Button>
          </McpAddFormPrimitive.Submit>
        </div>
      </div>
    </McpAddFormPrimitive.Root>
  );
};
const FormRow: FC<FormRowContract> = ({ label, htmlFor, children }) => (
  <div className="flex flex-col gap-1.5">
    <Label htmlFor={htmlFor}>{label}</Label>
    <div className="flex flex-col gap-2">{children}</div>
  </div>
);
