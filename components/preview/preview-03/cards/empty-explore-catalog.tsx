import { Button } from "@/components/ui/skeuo/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/skeuo/empty"
import { RiRecordCircleLine } from "@remixicon/react"

export function EmptyExploreCatalog() {
  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col rounded-lg p-4">
      <Empty className="p-4">
        <EmptyMedia variant="icon">
          <RiRecordCircleLine />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Explore Catalog</EmptyTitle>
          <EmptyDescription>
            Check your ISRC codes, metadata, and visual assets before going
            live.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>View Catalog</Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
