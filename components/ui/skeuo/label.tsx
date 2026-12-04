"use client"

import * as React from "react"
import { cn } from "cn"

function SkeuoLabel({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="skeuo-label"
      className={cn(
        "text-shadow-skeuo-engraved text-skeuo-muted-foreground block text-xs font-medium tracking-widest uppercase select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { SkeuoLabel }
