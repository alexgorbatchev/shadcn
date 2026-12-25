import type { ThemePreset } from "../../src/theme/types";
import type { ComponentType } from "react";
import type { ComponentProp, StoryExample } from "../llm-docs/types";

export interface IComponentLink {
  name: string;
  exports: string[];
  category: string;
  path: string;
}

export interface ICatalogEntry extends IComponentLink {
  markdown: string;
  json: string;
  storybook: string;
  exampleCount: number;
  import?: string;
  stylesheet?: string;
  install?: string;
}

export interface ICatalog {
  name: string;
  version: string;
  components: ICatalogEntry[];
}

export interface IComponentReference extends ICatalogEntry {
  package: string;
  version: string;
  description: string;
  source: string;
  props: ComponentProp[];
  examples: (StoryExample & { name: string; path: string; storybook: string })[];
}

export interface ISite {
  name: string;
  version: string;
  repository: string;
  components: IComponentLink[];
}

export interface IExample extends StoryExample {
  id: string;
  name: string;
  slug: string;
}

export interface IReference {
  kind: "reference";
  entry: ICatalogEntry;
  description: string;
  source: string;
  examples: IExample[];
  props: ComponentProp[];
}

export type Page =
  | { kind: "home" }
  | { kind: "docs"; install: string; fonts: string }
  | { kind: "components" }
  | { kind: "agents" }
  | IReference;

export interface ISiteProps {
  page: Page;
  site: ISite;
  root: string;
  Home?: ComponentType<IHomeProps>;
  DemoChat?: ComponentType<Pick<ISite, "components">>;
}

export interface IHomeProps {
  site: ISite;
  onPresetChange: (value: ThemePreset) => void;
}
