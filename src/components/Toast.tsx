import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { ComponentProps, CSSProperties, MouseEvent, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, LoaderCircleIcon, XIcon } from "lucide-react";
import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import { useDirection } from "./DirectionProvider.js";
import { cn } from "../utils/cn.js";
import { Button } from "./Button.js";

type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
interface IToastOffset {
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
}
type ToastOffset = string | number | IToastOffset;
type ToastType = "default" | "success" | "info" | "warning" | "error" | "loading";

interface IToastActionConfig {
  label: ReactNode;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

interface IToastOptions {
  id?: string;
  description?: ReactNode;
  type?: ToastType;
  /** Milliseconds before auto-dismissing. Pass `0` or `Infinity` to keep the toast open until dismissed. */
  timeout?: number;
  priority?: "low" | "high";
  action?: IToastActionConfig;
  cancel?: IToastActionConfig;
  /** Overrides the toaster's default `closeButton` visibility for this toast. */
  closeButton?: boolean;
  onClose?: () => void;
  onRemove?: () => void;
}

interface IToastUpdateOptions extends Omit<IToastOptions, "id"> {
  title?: ReactNode;
}

type ToastPromiseEntry<Value = never> =
  | ReactNode
  | IToastUpdateOptions
  | ((value: Value) => ReactNode | IToastUpdateOptions);

interface IToastPromiseOptions<Value> {
  loading: ReactNode | IToastUpdateOptions;
  success: ToastPromiseEntry<Value>;
  error: ToastPromiseEntry<unknown>;
}

interface IToastData {
  cancel?: IToastActionConfig;
  closeButton?: boolean;
}

type ToastManagerInstance = ReturnType<typeof ToastPrimitive.createToastManager<IToastData>>;

const COMPACT_ACTION_CLASS =
  "h-[min(calc(var(--ag-control-h)-4px),max(1.375rem,calc(var(--ag-control-h)-12px)))] shrink-0 px-1.5 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5";

const VIEWPORT_POSITION_CLASSES: Record<ToastPosition, string> = {
  "top-left":
    "top-[var(--toast-mobile-offset-top,1rem)] sm:top-[var(--toast-offset-top,1rem)] sm:right-auto sm:left-[var(--toast-offset-left,1rem)] sm:mx-0 sm:w-full",
  "top-center": "top-[var(--toast-mobile-offset-top,1rem)] sm:top-[var(--toast-offset-top,1rem)] sm:mx-auto sm:w-full",
  "top-right":
    "top-[var(--toast-mobile-offset-top,1rem)] sm:top-[var(--toast-offset-top,1rem)] sm:right-[var(--toast-offset-right,1rem)] sm:left-auto sm:mx-0 sm:w-full",
  "bottom-left":
    "bottom-[var(--toast-mobile-offset-bottom,1rem)] sm:bottom-[var(--toast-offset-bottom,1rem)] sm:right-auto sm:left-[var(--toast-offset-left,1rem)] sm:mx-0 sm:w-full",
  "bottom-center":
    "bottom-[var(--toast-mobile-offset-bottom,1rem)] sm:bottom-[var(--toast-offset-bottom,1rem)] sm:mx-auto sm:w-full",
  "bottom-right":
    "bottom-[var(--toast-mobile-offset-bottom,1rem)] sm:bottom-[var(--toast-offset-bottom,1rem)] sm:right-[var(--toast-offset-right,1rem)] sm:left-auto sm:mx-0 sm:w-full",
};

const SWIPE_DIRECTIONS: Record<ToastPosition, ("up" | "down" | "left" | "right")[]> = {
  "top-left": ["up", "left"],
  "top-center": ["up", "right", "left"],
  "top-right": ["up", "right"],
  "bottom-left": ["down", "left"],
  "bottom-center": ["down", "right", "left"],
  "bottom-right": ["down", "right"],
};

const defaultToastManager: ToastManagerInstance = ToastPrimitive.createToastManager<IToastData>();
let nextImperativeToastId = 0;

function formatOffset(value: string | number): string {
  return typeof value === "number" ? `${value}px` : value;
}

function resolveOffsetVars(prefix: "--toast-offset" | "--toast-mobile-offset", offset?: ToastOffset): CSSProperties {
  if (offset === undefined) return {};
  const vars: Record<string, string> = {};
  if (typeof offset === "string" || typeof offset === "number") {
    const formatted = formatOffset(offset);
    vars[`${prefix}-top`] = formatted;
    vars[`${prefix}-right`] = formatted;
    vars[`${prefix}-bottom`] = formatted;
    vars[`${prefix}-left`] = formatted;
    return vars;
  }
  if (offset.top !== undefined) vars[`${prefix}-top`] = formatOffset(offset.top);
  if (offset.right !== undefined) vars[`${prefix}-right`] = formatOffset(offset.right);
  if (offset.bottom !== undefined) vars[`${prefix}-bottom`] = formatOffset(offset.bottom);
  if (offset.left !== undefined) vars[`${prefix}-left`] = formatOffset(offset.left);
  return vars;
}

function normalizeTimeout(timeout: number | undefined): number | undefined {
  if (timeout === undefined) return undefined;
  return Number.isFinite(timeout) ? timeout : 0;
}

function createClosingActionProps(
  toastId: string,
  action: IToastActionConfig,
  manager: ToastManagerInstance,
): ComponentProps<"button"> {
  return {
    children: action.label,
    onClick: (event) => {
      action.onClick(event);
      if (!event.defaultPrevented) {
        manager.close(toastId);
      }
    },
  };
}

function buildToastAddOptions(toastId: string, title: ReactNode, options?: IToastOptions) {
  const data: IToastData = {};
  if (options?.cancel) data.cancel = options.cancel;
  if (options?.closeButton !== undefined) data.closeButton = options.closeButton;
  return {
    id: toastId,
    title,
    description: options?.description,
    type: options?.type === "default" ? undefined : options?.type,
    timeout: normalizeTimeout(options?.timeout),
    priority: options?.priority,
    onClose: options?.onClose,
    onRemove: options?.onRemove,
    actionProps: options?.action ? createClosingActionProps(toastId, options.action, defaultToastManager) : undefined,
    data: Object.keys(data).length > 0 ? data : undefined,
  };
}

function isToastUpdateOptions(value: unknown): value is IToastUpdateOptions {
  if (typeof value !== "object" || value === null) return false;
  if ("$$typeof" in value) return false;
  return (
    "title" in value ||
    "description" in value ||
    "type" in value ||
    "timeout" in value ||
    "priority" in value ||
    "action" in value ||
    "cancel" in value ||
    "closeButton" in value ||
    "onClose" in value ||
    "onRemove" in value
  );
}

function normalizePromiseEntry(toastId: string, entry: ReactNode | IToastUpdateOptions, type: ToastType) {
  if (isToastUpdateOptions(entry)) {
    const data: IToastData = {};
    if (entry.cancel) data.cancel = entry.cancel;
    if (entry.closeButton !== undefined) data.closeButton = entry.closeButton;
    return {
      title: entry.title,
      description: entry.description,
      type: entry.type === "default" ? undefined : (entry.type ?? type),
      timeout: normalizeTimeout(entry.timeout),
      priority: entry.priority,
      onClose: entry.onClose,
      onRemove: entry.onRemove,
      actionProps: entry.action ? createClosingActionProps(toastId, entry.action, defaultToastManager) : undefined,
      data: Object.keys(data).length > 0 ? data : undefined,
    };
  }
  return { title: entry, type };
}

function addImperativeToast(title: ReactNode, options?: IToastOptions): string {
  const toastId = options?.id ?? `toast-imperative-${++nextImperativeToastId}`;
  return defaultToastManager.add(buildToastAddOptions(toastId, title, options));
}

function updateImperativeToast(id: string, options: IToastUpdateOptions): void {
  const data: IToastData = {};
  if (options.cancel) data.cancel = options.cancel;
  if (options.closeButton !== undefined) data.closeButton = options.closeButton;
  defaultToastManager.update(id, {
    ...(options.title !== undefined ? { title: options.title } : {}),
    ...(options.description !== undefined ? { description: options.description } : {}),
    ...(options.type !== undefined ? { type: options.type === "default" ? undefined : options.type } : {}),
    ...(options.timeout !== undefined ? { timeout: normalizeTimeout(options.timeout) } : {}),
    ...(options.priority !== undefined ? { priority: options.priority } : {}),
    ...(options.onClose !== undefined ? { onClose: options.onClose } : {}),
    ...(options.onRemove !== undefined ? { onRemove: options.onRemove } : {}),
    ...(options.action !== undefined
      ? { actionProps: createClosingActionProps(id, options.action, defaultToastManager) }
      : {}),
    ...(Object.keys(data).length > 0 ? { data } : {}),
  });
}

function promiseImperativeToast<Value>(promise: Promise<Value>, options: IToastPromiseOptions<Value>): Promise<Value> {
  const toastId = `toast-imperative-${++nextImperativeToastId}`;
  defaultToastManager.add({ id: toastId, ...normalizePromiseEntry(toastId, options.loading, "loading") });
  return promise.then(
    (value) => {
      const resolved = typeof options.success === "function" ? options.success(value) : options.success;
      defaultToastManager.update(toastId, normalizePromiseEntry(toastId, resolved, "success"));
      return value;
    },
    (error: unknown) => {
      const resolved = typeof options.error === "function" ? options.error(error) : options.error;
      defaultToastManager.update(toastId, normalizePromiseEntry(toastId, resolved, "error"));
      return Promise.reject(error);
    },
  );
}

interface IToastFunction {
  (title: ReactNode, options?: IToastOptions): string;
  success: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
  info: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
  warning: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
  error: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
  loading: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
  promise: <Value>(promise: Promise<Value>, options: IToastPromiseOptions<Value>) => Promise<Value>;
  update: (id: string, options: IToastUpdateOptions) => void;
  dismiss: (id?: string) => void;
}

const toast: IToastFunction = Object.assign(addImperativeToast, {
  success: (title: ReactNode, options?: Omit<IToastOptions, "type">) =>
    addImperativeToast(title, { ...options, type: "success" }),
  info: (title: ReactNode, options?: Omit<IToastOptions, "type">) =>
    addImperativeToast(title, { ...options, type: "info" }),
  warning: (title: ReactNode, options?: Omit<IToastOptions, "type">) =>
    addImperativeToast(title, { ...options, type: "warning" }),
  error: (title: ReactNode, options?: Omit<IToastOptions, "type">) =>
    addImperativeToast(title, { ...options, type: "error" }),
  loading: (title: ReactNode, options?: Omit<IToastOptions, "type">) =>
    addImperativeToast(title, { ...options, type: "loading" }),
  promise: promiseImperativeToast,
  update: updateImperativeToast,
  dismiss: (id?: string) => defaultToastManager.close(id),
});

function ToastProvider(props: ToastPrimitive.Provider.Props): ReactElement {
  return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal({ container, ref, children, ...props }: ToastPrimitive.Portal.Props): ReactElement {
  const resolvedContainer = usePortalContainer(container);
  const portal = usePortalNode(ref);
  return (
    <ToastPrimitive.Portal data-slot="toast-portal" container={resolvedContainer} ref={portal.ref} {...props}>
      <PortalProvider container={portal.node}>{children}</PortalProvider>
    </ToastPrimitive.Portal>
  );
}

type ToastViewportProps = ToastPrimitive.Viewport.Props &
  IDensityProps & {
    position?: ToastPosition;
    offset?: ToastOffset;
    mobileOffset?: ToastOffset;
    /**
     * Render the viewport as a polite live region. Defaults to true. Pass false when the application
     * announces each toast through its own live region, so screen readers hear it once.
     */
    live?: boolean;
  };
function ToastViewport({
  density,
  dir,
  position = "bottom-right",
  offset,
  mobileOffset,
  live = true,
  className,
  style,
  ...props
}: ToastViewportProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const inheritedDirection = useDirection();
  const offsetStyle: CSSProperties = {
    ...resolveOffsetVars("--toast-offset", offset),
    ...resolveOffsetVars("--toast-mobile-offset", mobileOffset),
  };
  const liveOverrides = live
    ? undefined
    : {
        "aria-live": undefined,
        "aria-atomic": undefined,
        "aria-relevant": undefined,
      };
  return (
    <DensityContext.Provider value={resolvedDensity}>
      <ToastPrimitive.Viewport
        dir={dir ?? inheritedDirection}
        data-density={resolvedDensity}
        data-position={position}
        data-slot="toast-viewport"
        className={(state) =>
          cn(
            "group/viewport pointer-events-none fixed z-50 right-[var(--toast-mobile-offset-right,1rem)] left-[var(--toast-mobile-offset-left,1rem)] isolate mx-auto max-w-sm outline-none",
            VIEWPORT_POSITION_CLASSES[position],
            typeof className === "function" ? className(state) : className,
          )
        }
        style={(state) => ({
          ...offsetStyle,
          ...(typeof style === "function" ? style(state) : style),
        })}
        {...liveOverrides}
        {...props}
      />
    </DensityContext.Provider>
  );
}

type ToastProps = ToastPrimitive.Root.Props & IDensityProps;
function Toast({ density, className, ...props }: ToastProps): ReactElement {
  return (
    <ToastPrimitive.Root
      data-density={density}
      data-slot="toast"
      className={(state) =>
        cn(
          "group/toast pointer-events-auto absolute right-0 bottom-0 w-full overflow-clip rounded-md border border-frame-edge bg-popover text-popover-foreground shadow-frame outline-none select-none focus-visible:ring-(length:--focus-line) focus-visible:ring-focus [--offset-y:calc(var(--toast-offset-y)*-1-var(--toast-index)*var(--ag-panel-padding))] group-data-[position^=top]/viewport:top-0 group-data-[position^=top]/viewport:bottom-auto group-data-[position^=top]/viewport:[--offset-y:calc(var(--toast-offset-y)+var(--toast-index)*var(--ag-panel-padding))] [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)+var(--toast-swipe-movement-y)))] transition-[transform,opacity] duration-120 ease-out data-limited:opacity-0 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props): ReactElement {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={(state) =>
        cn(
          "flex items-start gap-control-gap p-panel text-sm leading-normal",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props): ReactElement {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={(state) =>
        cn(
          "text-sm leading-normal font-medium wrap-anywhere",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props): ReactElement {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={(state) =>
        cn(
          "text-sm wrap-anywhere text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function ToastAction({
  analytics,
  className,
  render = <Button variant="outline" size="xs" />,
  ...props
}: ToastPrimitive.Action.Props & IAnalyticsProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("ToastAction", analytics, { name: "ui.activate" }, props.onClick);

  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={(state) => cn(COMPACT_ACTION_CLASS, typeof className === "function" ? className(state) : className)}
      {...props}
      onClick={trackedOnClick}
    />
  );
}

function ToastClose({
  analytics,
  className,
  children,
  render = <Button variant="ghost" size="icon-xs" hitArea="large" />,
  ...props
}: ToastPrimitive.Close.Props & IAnalyticsProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("ToastClose", analytics, { name: "ui.activate" }, props.onClick);

  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={(state) =>
        cn(
          "relative my-[calc((1lh-min(1.5rem,calc(var(--ag-control-h)-4px)))/2)] -me-[calc((min(1.5rem,calc(var(--ag-control-h)-4px))-0.75rem)/2)] size-[min(1.5rem,calc(var(--ag-control-h)-4px))] shrink-0 text-muted-foreground hover:text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      onClick={trackedOnClick}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastPrimitive.Close>
  );
}

type ToastIconProps = { type?: string };
function ToastIcon({ type }: ToastIconProps): ReactElement | null {
  switch (type) {
    case "success":
      return <CircleCheckIcon aria-hidden="true" />;
    case "info":
      return <InfoIcon aria-hidden="true" />;
    case "warning":
      return <TriangleAlertIcon aria-hidden="true" />;
    case "error":
      return <OctagonXIcon aria-hidden="true" className="text-destructive" />;
    case "loading":
      return <LoaderCircleIcon aria-hidden="true" className="animate-spin motion-reduce:animate-none" />;
    default:
      return null;
  }
}

function ToastFooter({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="toast-footer"
      className={cn(
        "flex flex-wrap items-center justify-end gap-control-gap border-t border-border bg-muted/50 px-panel py-1.5 empty:hidden",
        className,
      )}
      {...props}
    />
  );
}

function isToastData(value: unknown): value is IToastData {
  return typeof value === "object" && value !== null;
}

interface IToastListProps {
  closeButton: boolean;
  position: ToastPosition;
}

function ToastList({ closeButton, position }: IToastListProps): ReactElement {
  const { toasts, close } = ToastPrimitive.useToastManager();
  const swipeDirection = SWIPE_DIRECTIONS[position];
  return (
    <>
      {toasts.map((toastItem) => {
        const data = isToastData(toastItem.data) ? toastItem.data : undefined;
        const showClose = data?.closeButton ?? closeButton;
        const cancel = data?.cancel;
        const hasFooter = Boolean(toastItem.actionProps || cancel);
        return (
          <Toast key={toastItem.id} toast={toastItem} swipeDirection={swipeDirection}>
            <ToastContent className="max-sm:px-panel-sm">
              <div className="flex min-w-0 flex-1 items-start gap-control-gap">
                <span data-slot="toast-icon" className="mt-[calc((1lh-1rem)/2)] shrink-0 empty:hidden [&_svg]:size-4">
                  <ToastIcon type={toastItem.type} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <ToastTitle />
                  <ToastDescription />
                </div>
              </div>
              {showClose && <ToastClose />}
            </ToastContent>
            {hasFooter && (
              <ToastFooter className="max-sm:px-panel-sm">
                {cancel && (
                  <Button
                    variant="outline"
                    size="xs"
                    data-slot="toast-cancel"
                    className={COMPACT_ACTION_CLASS}
                    onClick={(event) => {
                      cancel.onClick(event);
                      if (!event.defaultPrevented) {
                        close(toastItem.id);
                      }
                    }}
                  >
                    {cancel.label}
                  </Button>
                )}
                <ToastAction />
              </ToastFooter>
            )}
          </Toast>
        );
      })}
    </>
  );
}

type IToastToasterProps = ToastPrimitive.Provider.Props &
  IDensityProps & {
    position?: ToastPosition;
    offset?: ToastOffset;
    mobileOffset?: ToastOffset;
    /** Show the top-right dismiss control on each toast. Defaults to true. */
    closeButton?: boolean;
    /**
     * Render the notifications region as a polite live region. Defaults to true. Pass false when the
     * application announces each toast through its own live region, so screen readers hear it once.
     */
    live?: boolean;
    /** Accessible name for the notifications region. Defaults to "Notifications". */
    label?: string;
    viewportClassName?: ToastViewportProps["className"];
  };

function ToastToaster({
  children,
  density,
  position = "bottom-right",
  offset,
  mobileOffset,
  closeButton = true,
  live = true,
  label = "Notifications",
  viewportClassName,
  toastManager = defaultToastManager,
  ...props
}: IToastToasterProps): ReactElement {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport
          density={density}
          position={position}
          offset={offset}
          mobileOffset={mobileOffset}
          live={live}
          aria-label={label}
          className={viewportClassName}
        >
          <ToastList closeButton={closeButton} position={position} />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

const createToastManager = ToastPrimitive.createToastManager;
export {
  Toast,
  ToastToaster,
  ToastProvider,
  ToastPortal,
  ToastViewport,
  ToastContent,
  ToastFooter,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
  createToastManager,
  toast,
};
export type {
  IToastActionConfig,
  IToastOffset,
  IToastOptions,
  IToastPromiseOptions,
  IToastToasterProps,
  IToastUpdateOptions,
  ToastOffset,
  ToastPosition,
  ToastType,
};
