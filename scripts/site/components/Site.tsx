import { type ReactElement } from "react";
import { useLocalStorage } from "usehooks-ts";
import { ArrowUpRightIcon, LayersIcon, MoonIcon, SunIcon } from "lucide-react";
import { GitHubIcon } from "../../../src/components/assistant-ui/elements/GitHubIcon";
import { Button } from "../../../src/components/Button";
import { ButtonLink } from "../../../src/components/ButtonLink";
import { DensityProvider } from "../../../src/components/DensityProvider";
import { ThemeProvider } from "../../../src/components/ThemeProvider";
import { TooltipProvider } from "../../../src/components/Tooltip";
import { useTheme } from "../../../src/hooks/useTheme";
import { DEFAULT_THEME_PRESET, THEME_PRESETS } from "../../../src/theme/constants";
import type { ThemePreset } from "../../../src/theme/types";
import type { ISiteProps } from "../types";
import { NAVIGATION, PRESET_STORAGE_KEY, THEME_STORAGE_KEY } from "../constants";
import { Search } from "./Search";
import { Catalog } from "./Catalog";
import { Reference } from "./Reference";
import { Guide } from "./Guide";
import { Agents } from "./Agents";

function ThemeButton(): ReactElement {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      aria-label="Toggle color scheme"
      size="icon-lg"
      variant="ghost"
      hitArea="large"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <MoonIcon className="dark:hidden" aria-hidden />
      <SunIcon className="hidden dark:block" aria-hidden />
    </Button>
  );
}

export function Site({ root, page, site, Home, DemoChat }: ISiteProps): ReactElement {
  const [stored, setPreset] = useLocalStorage<ThemePreset>(PRESET_STORAGE_KEY, DEFAULT_THEME_PRESET);
  const preset = THEME_PRESETS.find((item) => item.value === stored)?.value ?? DEFAULT_THEME_PRESET;
  const section = page.kind === "reference" ? "components" : page.kind;
  return (
    <ThemeProvider storageKey={THEME_STORAGE_KEY} preset={preset}>
      <DensityProvider touchOnMobile className="site">
        <TooltipProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <header className="site-header">
            <div className="frame masthead">
              <a href={root} className="wordmark" aria-label={`${site.name} home`}>
                <LayersIcon aria-hidden strokeWidth={2.4} />
                shadcn
              </a>
              <nav aria-label="Main">
                {NAVIGATION.map(({ name, path }) => (
                  <a key={path} href={root + path} aria-current={path === `${section}/` ? "page" : undefined}>
                    {name}
                    {path === "storybook/" && <ArrowUpRightIcon aria-hidden />}
                  </a>
                ))}
              </nav>
              <div className="tools">
                <Search site={site} root={root} />
                <ButtonLink
                  aria-label="GitHub repository"
                  size="icon-lg"
                  variant="ghost"
                  hitArea="large"
                  href={site.repository}
                >
                  <GitHubIcon />
                </ButtonLink>
                <ThemeButton />
                {page.kind === "home" && DemoChat && <DemoChat components={site.components} />}
              </div>
            </div>
          </header>
          <main id="main" className="frame">
            {page.kind === "home" && Home && <Home site={site} onPresetChange={setPreset} />}
            {page.kind === "docs" && <Guide root={root} page={page} />}
            {page.kind === "components" && <Catalog root={root} site={site} />}
            {page.kind === "reference" && <Reference root={root} site={site} page={page} />}
            {page.kind === "agents" && <Agents root={root} site={site} />}
          </main>
          <footer className="frame footer">
            <span>
              {site.name} <span>v{site.version}</span>
            </span>
            <nav aria-label="Resources">
              <a href={root + "llms.txt"}>llms.txt</a>
              <a href={root + "catalog.json"}>catalog.json</a>
              <a href={site.repository}>
                GitHub <ArrowUpRightIcon aria-hidden />
              </a>
            </nav>
          </footer>
        </TooltipProvider>
      </DensityProvider>
    </ThemeProvider>
  );
}
