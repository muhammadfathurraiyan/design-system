import { Badge } from "@/components/ui/skeuo/badge"
import { RiLockLine } from "@remixicon/react"

export function FrontDoor() {
  return (
    <div className="shadow-skeuo-raised bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h3
            data-slot="skeuo-label"
            className="text-shadow-skeuo-engraved text-muted-foreground text-xs font-medium tracking-widest uppercase"
          >
            Front Door
          </h3>
          <p className="text-sm text-muted-foreground">Smart Lock Pro</p>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          Locked
          <RiLockLine className="size-4" />
        </div>
      </div>
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-muted shadow-skeuo-recessed bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,var(--border)_10px,var(--border)_11px)]">
        <Badge variant="destructive" className="absolute top-2 right-2">
          Live
        </Badge>
      </div>
    </div>
  )
}
