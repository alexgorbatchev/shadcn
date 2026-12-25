import { useCallback, useRef, useState, type ReactElement } from "react";
import { ThreadPrimitive } from "@assistant-ui/react";
import { FocusIcon, Trash2Icon } from "lucide-react";
import { Button } from "../../../../Button.js";
import { Reasoning } from "../../../../assistant-ui/native/Reasoning.js";
import { NativeRuntimeFixture } from "../helpers.js";

interface IReasoningRefFixtureProps {
  kind: "object" | "callback" | "cleanup";
  onAttach: (node: HTMLDivElement | null) => void;
  onRelease: () => void;
}
export function ReasoningRefFixture({ kind, onAttach, onRelease }: IReasoningRefFixtureProps): ReactElement {
  const [visible, setVisible] = useState(true);
  const [attachment, setAttachment] = useState("initial");
  const reference = useRef<HTMLDivElement>(null);
  const callback = useCallback(
    (node: HTMLDivElement | null) => {
      onAttach(node);
      setAttachment(node ? "attached" : "released");
      if (kind === "cleanup")
        return () => {
          onRelease();
          setAttachment("released");
        };
    },
    [kind, onAttach, onRelease],
  );
  return (
    <NativeRuntimeFixture>
      <div className="flex flex-col gap-4">
        <ThreadPrimitive.Root>
          <ThreadPrimitive.Viewport>
            {visible && (
              <Reasoning.Root
                ref={kind === "object" ? reference : callback}
                tabIndex={-1}
                data-testid="Referenced reasoning"
              >
                <Reasoning.Trigger />
                <Reasoning.Content>
                  <Reasoning.Text>Ref lifecycle details</Reasoning.Text>
                </Reasoning.Content>
              </Reasoning.Root>
            )}
          </ThreadPrimitive.Viewport>
        </ThreadPrimitive.Root>
        <div role="group" aria-label="Test the reasoning ref" className="flex flex-wrap items-center gap-2">
          <output aria-label="Ref state" className="basis-full text-sm text-muted-foreground">
            Ref state: {attachment}
          </output>
          <Button variant="outline" onClick={() => reference.current?.focus()}>
            <FocusIcon aria-hidden="true" data-icon="inline-start" />
            Focus reasoning
          </Button>
          <Button variant="outline" onClick={() => setVisible(false)}>
            <Trash2Icon aria-hidden="true" data-icon="inline-start" />
            Remove reasoning
          </Button>
        </div>
      </div>
    </NativeRuntimeFixture>
  );
}
