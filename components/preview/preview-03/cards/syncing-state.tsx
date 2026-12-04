import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/skeuo/empty";
import { Button } from "@/components/ui/skeuo/button";
import { Spinner } from "@/components/ui/skeuo/spinner";

export function SyncingState() {
  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col rounded-lg p-4">
      <Empty className="p-4">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Spinner />
          </EmptyMedia>
          <EmptyTitle>Syncing your accounts</EmptyTitle>
          <EmptyDescription>
            We&apos;re pulling in your latest transactions. This usually takes
            a few seconds.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button className="border border-input">Cancel</Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
