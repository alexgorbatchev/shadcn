import { ArrowLeftIcon, MessageSquareIcon } from "lucide-react";
import type { PropsWithChildren, ReactElement } from "react";
import { Button } from "../../Button.js";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../../resizable/Resizable.js";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "../../Sheet.js";
import { useIsMobile } from "../hooks/useIsMobile.js";
import { Thread } from "./Thread.js";

/**
 * A page with the assistant beside it, in two panels with a movable divider. Below 768px the page takes the full width
 * and a button under it opens the assistant over the page.
 */
export function AssistantSidebar({ children }: PropsWithChildren): ReactElement {
  const isMobile = useIsMobile();
  return (
    <div data-slot="assistant-sidebar" className="flex size-full min-h-0 flex-col">
      {/* The page stays in the same panel at every width, so it keeps its state when the layout changes. */}
      <ResizablePanelGroup orientation="horizontal" className="min-h-0 flex-1">
        <ResizablePanel>{children}</ResizablePanel>
        {!isMobile && (
          <>
            <ResizableHandle withHandle thickness="strong" />
            <ResizablePanel>
              <Thread />
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
      {isMobile && (
        <div className="border-t border-border p-panel-sm">
          <Sheet>
            <SheetTrigger render={<Button variant="outline" fullWidth />}>
              <MessageSquareIcon aria-hidden="true" data-icon="inline-start" />
              Open chat
            </SheetTrigger>
            <SheetContent width="100%" showCloseButton={false}>
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex items-center gap-2 border-b border-border p-panel-sm">
                  <SheetClose render={<Button variant="outline" />}>
                    <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
                    Back to page
                  </SheetClose>
                  <SheetTitle>Chat</SheetTitle>
                </div>
                <div className="min-h-0 flex-1">
                  <Thread />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}
    </div>
  );
}
