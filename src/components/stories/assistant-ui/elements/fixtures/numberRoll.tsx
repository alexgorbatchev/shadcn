import { useState, type ComponentProps, type ReactElement } from "react";
import { CheckIcon, MinusIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "../../../../Button.js";
import { NumberRoll } from "../../../../assistant-ui/elements/NumberRoll.js";
import { NumberRollDigit } from "../../../../assistant-ui/elements/NumberRollDigit.js";
import { NumberRollPart } from "../../../../assistant-ui/elements/NumberRollPart.js";
export function NumberRollScene(props: ComponentProps<typeof NumberRoll>): ReactElement {
  const [value, setValue] = useState(props.value);
  const [isVisible, setVisible] = useState(true);
  const [duration, setDuration] = useState(props.duration);
  return (
    <div className="grid gap-3">
      {isVisible && <NumberRoll {...props} value={value} duration={duration} role="status" aria-label="Amount" />}
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setValue(1000)}>
          <PlusIcon data-icon="inline-start" />
          Increase amount
        </Button>
        <Button variant="outline" onClick={() => setValue(9)}>
          <MinusIcon data-icon="inline-start" />
          Decrease amount
        </Button>
        <Button variant="outline" onClick={() => setVisible(false)}>
          <Trash2Icon data-icon="inline-start" />
          Remove amount
        </Button>
        <Button variant="outline" onClick={() => setDuration(0)}>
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
      <NumberRollDigit {...props} digit={digit} />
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
      <NumberRollPart {...props} part={{ ...props.part, isExiting }} />
      <Button variant="outline" onClick={() => setExiting(true)}>
        <Trash2Icon aria-hidden="true" data-icon="inline-start" />
        Remove column
      </Button>
    </div>
  );
}
