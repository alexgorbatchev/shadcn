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
