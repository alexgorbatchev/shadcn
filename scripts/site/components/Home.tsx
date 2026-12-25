import { useState, type ReactElement } from "react";
import { useIsClient } from "usehooks-ts";
import type { DateRange } from "@daypicker/react";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  BoxesIcon,
  GitPullRequestIcon,
  MessagesSquareIcon,
  AtSignIcon,
  Volume2Icon,
  PackageIcon,
  PaletteIcon,
} from "lucide-react";
import { ButtonLink } from "../../../src/components/ButtonLink";
import { Card } from "../../../src/components/Card";
import { Calendar } from "../../../src/components/calendar/Calendar";
import { DensityProvider } from "../../../src/components/DensityProvider";
import { OptionSelect } from "../../../src/components/OptionSelect";
import { Slider } from "../../../src/components/Slider";
import { Switch } from "../../../src/components/Switch";
import { ToggleGroup, ToggleGroupItem } from "../../../src/components/ToggleGroup";
import { useTheme } from "../../../src/hooks/useTheme";
import { DEFAULT_THEME_PRESET, THEME_PRESETS } from "../../../src/theme/constants";
import { DENSITIES } from "../constants";
import type { IHomeProps } from "../types";
import { Activity } from "./Activity";
import { Wave } from "./Wave";

const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "full" });

function Notifications(): ReactElement {
  const [volume, setVolume] = useState(65);
  return (
    <Card className="sample notifications">
      <h3>
        <a href="components/forms/switch/">
          Notifications <ArrowUpRightIcon aria-hidden />
        </a>
      </h3>
      <label>
        <AtSignIcon aria-hidden />
        Mentions
        <Switch defaultChecked />
      </label>
      <label>
        <MessagesSquareIcon aria-hidden />
        Replies
        <Switch defaultChecked />
      </label>
      <label>
        <GitPullRequestIcon aria-hidden />
        Pull requests
        <Switch />
      </label>
      <div className="volume">
        <div className="row">
          <Volume2Icon aria-hidden />
          Volume <span>{volume}%</span>
        </div>
        <Slider getAriaLabel={() => "Notification volume"} value={volume} onValueChange={setVolume} />
      </div>
    </Card>
  );
}

function DateSelection(): ReactElement {
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2026, 5, 10), to: new Date(2026, 5, 16) });
  return (
    <Card className="sample dates">
      <h3>
        <a href="components/dates/calendar/">
          Date range <ArrowUpRightIcon aria-hidden />
        </a>
      </h3>
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        defaultMonth={new Date(2026, 5)}
        today={new Date(2026, 5, 10)}
        labels={{
          labelDayButton: (date, { today, selected }) =>
            [today && "Today", dateLabel.format(date), selected && "selected"].filter(Boolean).join(", "),
        }}
        className="mx-auto p-0"
      />
    </Card>
  );
}

export function Home({ site, onPresetChange }: IHomeProps): ReactElement {
  const { preset } = useTheme();
  // Hydrate the static picker's label before showing the saved selection.
  const hydrated = useIsClient();
  const [density, setDensity] = useState("comfortable");
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="package">
            <PackageIcon aria-hidden />
            {site.name}
            <span>v{site.version}</span>
          </p>
          <h1>
            React components
            <br />
            for dense interfaces<span>.</span>
          </h1>
          <p className="lede">
            Build dashboards, editors and AI tools with Base UI and Tailwind CSS. Explore {site.components.length}{" "}
            component references.
          </p>
          <div className="actions">
            <ButtonLink density="touch" size="lg" href="docs/">
              <BookOpenIcon aria-hidden data-icon="inline-start" />
              Get started
            </ButtonLink>
            <ButtonLink density="touch" size="lg" variant="outline" href="components/">
              <BoxesIcon aria-hidden data-icon="inline-start" />
              Browse components
            </ButtonLink>
          </div>
        </div>
        <Wave />
      </section>
      <section className="showcase" aria-labelledby="showcase-heading">
        <div className="sample-settings">
          <h2 id="showcase-heading">Live examples</h2>
          <div className="settings">
            <div className="preset">
              <PaletteIcon aria-hidden />
              <OptionSelect
                aria-label="Design preset"
                options={THEME_PRESETS}
                value={hydrated ? preset : DEFAULT_THEME_PRESET}
                onValueChange={(value) =>
                  onPresetChange(THEME_PRESETS.find((item) => item.value === value)?.value ?? DEFAULT_THEME_PRESET)
                }
              />
            </div>
            <ToggleGroup
              aria-label="Example density"
              variant="outline"
              required
              spacing={0}
              value={[density]}
              onValueChange={([value]) => setDensity(value)}
            >
              {DENSITIES.map(({ value, label }) => (
                <ToggleGroupItem value={value} key={value}>
                  {label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>
        <DensityProvider density={DENSITIES.find((item) => item.value === density)?.value} className="samples">
          <Activity />
          <Notifications />
          <DateSelection />
        </DensityProvider>
      </section>
    </>
  );
}
