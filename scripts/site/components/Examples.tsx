import { useState, type ReactElement } from "react";
import { EyeIcon, PencilIcon, RefreshCwIcon, SmartphoneIcon } from "lucide-react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../../src/components/Accordion";
import { Badge } from "../../../src/components/Badge";
import { BarList } from "../../../src/components/BarList";
import { Button } from "../../../src/components/Button";
import { Card } from "../../../src/components/Card";
import { Checkbox } from "../../../src/components/Checkbox";
import { ColorPicker } from "../../../src/components/color-picker/ColorPicker";
import { CopyButton } from "../../../src/components/CopyButton";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../../../src/components/input-otp/InputOTP";
import { JsonViewer } from "../../../src/components/JsonViewer";
import { Label } from "../../../src/components/Label";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "../../../src/components/NumberField";
import { Progress } from "../../../src/components/Progress";
import { RadioGroup, RadioGroupItem } from "../../../src/components/RadioGroup";
import { StarRating } from "../../../src/components/StarRating";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../src/components/Tabs";
import { Textarea } from "../../../src/components/Textarea";
import { ToggleGroup, ToggleGroupItem } from "../../../src/components/ToggleGroup";
import { SampleTitle } from "./SampleTitle";
import { Team } from "./Team";

const TASKS = ["Update docs", "Check contrast", "Approve changes", "Tag version", "Publish release"];

function Checklist(): ReactElement {
  const [done, setDone] = useState(TASKS.slice(0, 2));
  const ready = done.length === TASKS.length;
  return (
    <Card className="sample">
      <div className="row">
        <SampleTitle path="forms/checkbox">Release checklist</SampleTitle>
        <Badge variant={ready ? "success" : "secondary"}>
          {done.length}/{TASKS.length}
        </Badge>
      </div>
      <Progress
        aria-label="Release progress"
        max={TASKS.length}
        value={done.length}
        tone={ready ? "success" : "primary"}
      />
      <div className="flex flex-1 flex-col justify-around gap-2">
        {TASKS.map((task) => (
          <Label key={task} className="cursor-pointer gap-3">
            <Checkbox
              checked={done.includes(task)}
              onCheckedChange={(checked) => setDone(checked ? [...done, task] : done.filter((item) => item !== task))}
            />
            <span className={done.includes(task) ? "text-muted-foreground line-through" : undefined}>{task}</span>
          </Label>
        ))}
      </div>
    </Card>
  );
}

function Swatch(): ReactElement {
  const [color, setColor] = useState("#a337d4");
  return (
    <Card className="sample">
      <div className="row">
        <SampleTitle path="forms/color-picker">Color picker</SampleTitle>
        <CopyButton label="Copy hex color" size="icon-sm" hitArea="large" value={color} />
      </div>
      <div className="m-auto">
        <ColorPicker label="Accent" value={color} onValueChange={setColor} />
      </div>
    </Card>
  );
}

const SOURCES = [
  { id: "search", label: "Search", visits: 4856, signups: 217 },
  { id: "direct", label: "Direct", visits: 3201, signups: 192 },
  { id: "github", label: "GitHub", visits: 2190, signups: 294 },
  { id: "news", label: "Newsletter", visits: 1459, signups: 108 },
];

function Traffic(): ReactElement {
  return (
    <Card className="sample">
      <SampleTitle path="data-display/bar-list">Traffic sources</SampleTitle>
      <Tabs defaultValue="visits" className="gap-4">
        <TabsList aria-label="Traffic metric">
          <TabsTrigger value="visits">Visits</TabsTrigger>
          <TabsTrigger value="signups">Signups</TabsTrigger>
        </TabsList>
        {(["visits", "signups"] as const).map((metric) => (
          <TabsContent key={metric} value={metric}>
            <BarList
              label={`Referral ${metric}`}
              items={SOURCES.map((row) => ({ ...row, value: row[metric] })).sort((a, b) => b.value - a.value)}
              valueFormatter={(count) => count.toLocaleString("en-US")}
            />
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}

const PLANS = [
  { label: "Starter", price: 8 },
  { label: "Pro", price: 16 },
  { label: "Business", price: 24 },
];

function Estimate(): ReactElement {
  const [plan, setPlan] = useState(PLANS[1]);
  const [seats, setSeats] = useState<number | null>(3);
  return (
    <Card className="sample">
      <SampleTitle path="forms/number-field">Plan calculator</SampleTitle>
      <RadioGroup
        aria-label="Plan"
        value={plan.label}
        onValueChange={(name) => setPlan(PLANS.find((item) => item.label === name) ?? plan)}
        className="gap-3"
      >
        {PLANS.map(({ label, price }) => (
          <Label key={label} className="cursor-pointer">
            <RadioGroupItem value={label} />
            {label}
            <span className="ml-auto text-muted-foreground">${price}/seat</span>
          </Label>
        ))}
      </RadioGroup>
      <NumberField id="seats" min={1} max={100} value={seats} onValueChange={setSeats}>
        <Label htmlFor="seats">Seats</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Remove seat" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Add seat" />
        </NumberFieldGroup>
      </NumberField>
      <div className="row mt-auto border-t pt-3">
        <span className="text-muted-foreground">Monthly total</span>
        <output className="text-2xl font-semibold">{seats ? `$${seats * plan.price}` : "—"}</output>
      </div>
    </Card>
  );
}

function Review(): ReactElement {
  const [rating, setRating] = useState(4);
  const [text, setText] = useState("");
  const [preview, setPreview] = useState(false);
  return (
    <Card className="sample">
      <SampleTitle path="forms/star-rating">{preview ? "Review preview" : "Write a review"}</SampleTitle>
      <div className="grid gap-2">
        <span>How was the demo?</span>
        <StarRating label="Demo rating" value={rating} clearable={false} onValueChange={setRating} readOnly={preview} />
      </div>
      {preview ? (
        <p className="whitespace-pre-wrap wrap-anywhere">{text}</p>
      ) : (
        <div className="grid gap-2">
          <Label htmlFor="review">Review</Label>
          <Textarea
            id="review"
            bounded
            maxLength={280}
            rows={3}
            value={text}
            placeholder="What stood out?"
            onChange={(event) => setText(event.target.value)}
          />
        </div>
      )}
      <Button variant="outline" className="mt-auto" disabled={!text.trim()} onClick={() => setPreview(!preview)}>
        {preview ? (
          <PencilIcon aria-hidden data-icon="inline-start" />
        ) : (
          <EyeIcon aria-hidden data-icon="inline-start" />
        )}
        {preview ? "Edit review" : "Preview review"}
      </Button>
    </Card>
  );
}

function Response(): ReactElement {
  const [status, setStatus] = useState("200");
  const response =
    status === "200"
      ? { status: 200, project: { id: 42, name: "Orbit", active: true } }
      : { status: 404, error: "Project not found" };
  return (
    <Card className="sample response">
      <div className="row">
        <SampleTitle path="data-display/json-viewer">API response</SampleTitle>
        <CopyButton
          label="Copy response"
          size="icon-sm"
          hitArea="large"
          value={() => JSON.stringify(response, null, 2)}
        />
      </div>
      <div className="row">
        <code>GET /projects/42</code>
        <ToggleGroup
          aria-label="Response status"
          required
          variant="outline"
          spacing={0}
          value={[status]}
          onValueChange={([value]) => setStatus(value)}
        >
          <ToggleGroupItem value="200">200</ToggleGroupItem>
          <ToggleGroupItem value="404">404</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <JsonViewer label="Response body" value={response} rows={8} />
    </Card>
  );
}

function Pairing(): ReactElement {
  const [code, setCode] = useState("2846");
  const [input, setInput] = useState("");
  const complete = input.length === code.length;
  return (
    <Card className="sample">
      <SampleTitle path="forms/input-otp">Pair a device</SampleTitle>
      <div className="my-auto grid justify-items-center gap-4">
        <SmartphoneIcon aria-hidden className="size-8 text-primary" />
        <p>
          Enter demo code <strong>{code}</strong>
        </p>
        <InputOTP
          aria-label="Pairing code"
          maxLength={4}
          pattern={REGEXP_ONLY_DIGITS}
          autoComplete="off"
          value={input}
          onChange={setInput}
          aria-invalid={complete && input !== code}
        >
          <InputOTPGroup>
            {[0, 1, 2, 3].map((index) => (
              <InputOTPSlot key={index} index={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <p role="status" className="min-h-5">
          {complete && (input === code ? "Device paired" : "Incorrect code")}
        </p>
      </div>
      <Button
        variant="outline"
        onClick={() => {
          setCode(String((Number(code) + 1739) % 10000).padStart(4, "0"));
          setInput("");
        }}
      >
        <RefreshCwIcon aria-hidden data-icon="inline-start" />
        New code
      </Button>
    </Card>
  );
}

function Questions(): ReactElement {
  return (
    <Card className="sample">
      <SampleTitle path="layout/accordion">Common questions</SampleTitle>
      <Accordion defaultValue={["start"]}>
        <AccordionItem value="start">
          <AccordionTrigger>How do I get started?</AccordionTrigger>
          <AccordionContent>
            Follow the{" "}
            <a className="underline" href="docs/">
              setup guide
            </a>{" "}
            to install the package, import the theme and render your first button.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="examples">
          <AccordionTrigger>Where are the examples?</AccordionTrigger>
          <AccordionContent>
            Open the{" "}
            <a className="underline" href="components/showcase/kitchen-sink/">
              Kitchen sink
            </a>{" "}
            or pick a component to see live examples and copy the code.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="agents">
          <AccordionTrigger>Can an agent use this?</AccordionTrigger>
          <AccordionContent>
            Yes. The{" "}
            <a className="underline" href="agents/">
              agent guide
            </a>{" "}
            links to the JSON catalog and Markdown references for every component.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

export function Examples(): ReactElement {
  return (
    <>
      <Team />
      <Checklist />
      <Swatch />
      <Traffic />
      <Estimate />
      <Review />
      <Response />
      <Pairing />
      <Questions />
    </>
  );
}
