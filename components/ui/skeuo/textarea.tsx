import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full shadow-skeuo-recessed bg-skeuo-muted rounded-md border border-skeuo-input px-2.5 py-2 text-base transition-[color,box-shadow] outline-none placeholder:text-skeuo-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skeuo-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:outline-2 aria-invalid:outline-skeuo-destructive md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
