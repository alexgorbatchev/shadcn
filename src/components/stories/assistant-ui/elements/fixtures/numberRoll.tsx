import { useState, type ComponentProps, type PropsWithChildren, type ReactElement } from "react";
import { CheckIcon, MinusIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "../../../../Button.js";
import { NumberRoll } from "../../../../assistant-ui/elements/NumberRoll.js";
import { NumberRollDigit } from "../../../../assistant-ui/elements/NumberRollDigit.js";
import { NumberRollPart } from "../../../../assistant-ui/elements/NumberRollPart.js";

function NumberPreview({ children }: PropsWithChildren): ReactElement {
  return <div className="grid min-h-lh items-center justify-items-start text-xl font-medium">{children}</div>;
}

export function NumberRollScene(props: ComponentProps<typeof NumberRoll>): ReactElement {
  const [value, setValue] = useState(props.value);
  const [isVisible, setVisible] = useState(true);
  const [duration, setDuration] = useState(props.duration);
  return (
    <div className="@container grid gap-3">
      <NumberPreview>
        {isVisible && <NumberRoll {...props} value={value} duration={duration} role="status" aria-label="Amount" />}
      </NumberPreview>
      <div className="grid w-fit gap-2 @min-[26rem]:grid-cols-2">
        <Button variant="outline" align="start" onClick={() => setValue(1000)}>
          <PlusIcon data-icon="inline-start" />
          Increase amount
        </Button>
        <Button variant="outline" align="start" onClick={() => setValue(9)}>
          <MinusIcon data-icon="inline-start" />
          Decrease amount
        </Button>
        <Button variant="outline" align="start" onClick={() => setVisible(false)}>
          <Trash2Icon data-icon="inline-start" />
          Remove amount
        </Button>
        <Button variant="outline" align="start" onClick={() => setDuration(0)}>
          <CheckIcon data-icon="inline-start" />
          Finish animation
        </Button>
      </div>
    </div>
  );
}

export function NumberRollDigitScene(props: ComponentProps<typeof NumberRollDigit>): ReactElement {
  const [digit, setDigit] = useState(props.digit);
  return (
    <div className="grid w-fit justify-items-start gap-3">
      <NumberPreview>
        <NumberRollDigit {...props} digit={digit} />
      </NumberPreview>
      <Button onClick={() => setDigit(0)}>
        <MinusIcon data-icon="inline-start" />
        Roll to zero
      </Button>
    </div>
  );
}

export function NumberRollPartScene(props: ComponentProps<typeof NumberRollPart>): ReactElement {
  const [isExiting, setExiting] = useState(false);
  return (
    <div className="grid w-fit justify-items-start gap-3">
      <NumberPreview>
        <NumberRollPart {...props} part={{ ...props.part, isExiting }} />
      </NumberPreview>
      <Button variant="outline" onClick={() => setExiting(true)}>
        <Trash2Icon aria-hidden="true" data-icon="inline-start" />
        Remove column
      </Button>
    </div>
  );
}
