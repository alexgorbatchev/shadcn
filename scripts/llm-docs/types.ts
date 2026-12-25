import type ts from "typescript";

export interface PackageMetadata {
  name: string;
  description: string;
  version?: string;
  homepage?: string;
  exports: Record<string, string | { import: string }>;
  repository?: { url: string };
}

export interface ComponentProp {
  name: string;
  type: string;
  optional: boolean;
  description: string;
}

export interface StoryExample {
  kind: "component" | "story";
  code: string;
}

export interface StoryReference {
  name: string;
  category: string;
  path: string;
  sourcePath: string;
  sourceUrl?: string;
  description: string;
  component?: PublicImport;
  parts: string[];
  props: ComponentProp[];
  examples: Record<string, StoryExample>;
}

export interface StoryDoc {
  reference: StoryReference;
  content: string;
}

export interface PublicImport {
  name: string;
  path: string;
}

export type PublicImports = Map<ts.Symbol, PublicImport[]>;
