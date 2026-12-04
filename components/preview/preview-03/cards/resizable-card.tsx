import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/skeuo/resizable";
import { SkeuoLabel } from "@/components/ui/skeuo/label";

export function ResizableCard() {
  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
      <SkeuoLabel>Resizable</SkeuoLabel>
      <p className="text-muted-foreground text-sm">
        Drag the divider to resize panes.
      </p>
      <div className="flex h-50 flex-col gap-3">
        <ResizablePanelGroup
          orientation="horizontal"
          className="border-input rounded-lg border"
        >
          <ResizablePanel defaultSize="50%">
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">One</span>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="50%">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="25%">
                <div className="flex h-full items-center justify-center p-6">
                  <span className="font-semibold">Two</span>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize="75%">
                <div className="flex h-full items-center justify-center p-6">
                  <span className="font-semibold">Three</span>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
