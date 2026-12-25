import { hydrateRoot } from "react-dom/client";
import { Site } from "./components/Site";
import type { ISite, ISiteProps } from "./types";
import "./site.css";

declare const __SITE__: ISite;
const root = document.getElementById("root");
const json = document.getElementById("page")?.textContent;
if (!root || !json) throw new Error("Documentation page is missing");
const props: Pick<ISiteProps, "root" | "page"> = JSON.parse(json);
const Home = props.page.kind === "home" ? (await import("./components/Home")).Home : undefined;
hydrateRoot(root, <Site {...props} site={__SITE__} Home={Home} />);
