import type { BrowserCommand } from "vitest/node";
import type { Page, Request, Route } from "playwright";

interface IRequestRecording {
  urls: string[];
  stop: () => Promise<void>;
}
const recordings = new WeakMap<Page, IRequestRecording>();

export const beginResourceRequests: BrowserCommand<[uncachedUrl?: string]> = async (
  { page },
  uncachedUrl,
): Promise<void> => {
  await recordings.get(page)?.stop();
  const urls: string[] = [];
  const listener = (request: Request) => {
    urls.push(request.url());
  };
  // Routing disables the HTTP cache, exposing duplicate requests for the same image.
  const forward = (route: Route) => route.continue();
  if (uncachedUrl) await page.route(uncachedUrl, forward);
  page.on("request", listener);
  recordings.set(page, {
    urls,
    async stop() {
      page.off("request", listener);
      if (uncachedUrl) await page.unroute(uncachedUrl, forward);
    },
  });
};

export const endResourceRequests: BrowserCommand<[]> = async (context): Promise<string[]> => {
  const recording = recordings.get(context.page);
  if (!recording) throw new Error("Resource request recording was not started.");
  await recording.stop();
  recordings.delete(context.page);
  return recording.urls;
};

declare module "vitest/browser" {
  interface BrowserCommands {
    beginResourceRequests: (uncachedUrl?: string) => Promise<void>;
    endResourceRequests: () => Promise<string[]>;
  }
}
