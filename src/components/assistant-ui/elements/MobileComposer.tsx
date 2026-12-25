import { useRef, type JSX, type ComponentProps } from "react";
import { ArrowUpIcon, MicIcon, PlusIcon, SparklesIcon, SquareIcon } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../../InputGroup.js";
import { Toolbar, ToolbarButton } from "../../Toolbar.js";

export function MobileComposer({
  value,
  keyboardOpen,
  running,
  actions,
  onAction,
  onAttach,
  onValueChange,
  onSend,
  onStop,
  onFocus,
  ...props
}: IMobileComposerProps): JSX.Element {
  const toolbar = useRef<HTMLDivElement>(null);
  const canSend = !running && value !== "" && onSend !== undefined;
  return (
    <div
      data-testid="MobileComposer"
      className="flex w-full max-w-sm flex-col gap-control-gap border-t border-border bg-background p-panel"
      {...props}
    >
      {!keyboardOpen && actions.length > 0 && (
        <Toolbar
          ref={toolbar}
          variant="plain"
          aria-label="Message actions"
          overflowSideOffset={({ side }) => {
            // Leave the message readable when the menu opens below the actions.
            const row = toolbar.current;
            if (side !== "bottom" || !row?.parentElement) return 4;
            return row.parentElement.getBoundingClientRect().bottom - row.getBoundingClientRect().bottom + 4;
          }}
        >
          {actions.map((action) => (
            <ToolbarButton
              key={action}
              focusableWhenDisabled={false}
              disabled={!onAction}
              onClick={() => onAction?.(action)}
            >
              <SparklesIcon aria-hidden="true" data-icon="inline-start" />
              {action}
            </ToolbarButton>
          ))}
        </Toolbar>
      )}
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupButton
            variant="outline"
            size="icon-sm"
            aria-label="Add an attachment"
            disabled={!onAttach}
            onClick={onAttach}
          >
            <PlusIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupInput
          value={value}
          readOnly={!onValueChange}
          onChange={(event) => onValueChange?.(event.target.value)}
          onFocus={onFocus}
          onKeyDown={(event) => {
            if (
              event.defaultPrevented ||
              event.key !== "Enter" ||
              event.shiftKey ||
              event.nativeEvent.isComposing ||
              event.nativeEvent.keyCode === 229
            )
              return;
            event.preventDefault();
            if (canSend) onSend();
          }}
          placeholder="Message"
          aria-label="Message"
        />
        <InputGroupAddon align="inline-end">
          {value === "" && <MicIcon aria-hidden="true" />}
          {(onSend || onStop) && (
            <InputGroupButton
              variant="default"
              size="icon-sm"
              aria-label={running ? "Stop" : "Send"}
              onClick={running ? onStop : onSend}
              disabled={running ? !onStop : !canSend}
            >
              {running ? <SquareIcon aria-hidden="true" /> : <ArrowUpIcon aria-hidden="true" />}
            </InputGroupButton>
          )}
        </InputGroupAddon>
      </InputGroup>
      {keyboardOpen && canSend && <span className="text-center text-sm text-muted-foreground">return to send</span>}
    </div>
  );
}

interface IMobileComposerProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "onFocus"> {
  value: string;
  keyboardOpen: boolean;
  running: boolean;
  actions: readonly string[];
  onAction?: (action: string) => void;
  onAttach?: () => void;
  onValueChange?: (value: string) => void;
  onSend?: () => void;
  onStop?: () => void;
  onFocus?: () => void;
}
