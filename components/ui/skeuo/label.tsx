import * as React from "react"
import { cn } from "cn"

function SkeuoLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="skeuo-label"
      className={cn(
        "skeuo-engraved text-muted-foreground block text-xs font-medium tracking-widest uppercase",
        className
      )}
      {...props}
    />
  )
}

export { SkeuoLabel }
