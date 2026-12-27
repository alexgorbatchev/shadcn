declare module "*.svg" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.wav" {
  const src: string;
  export default src;
}

declare module "*.webm" {
  const src: string;
  export default src;
}

declare module "*.css" {}

declare module "*?url" {
  const src: string;
  export default src;
}

declare module "*?inline" {
  const content: string;
  export default content;
}

interface WebpackContext {
  keys(): string[];
  <T = unknown>(id: string): T;
}

interface ImportMeta {
  webpackContext(
    request: string,
    options?: {
      recursive?: boolean;
      regExp?: RegExp;
      mode?: "sync" | "eager" | "weak" | "lazy" | "lazy-once";
    },
  ): WebpackContext;
}
