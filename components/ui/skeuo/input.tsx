import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function SkeuoInput({
  className,
  ...props
}: React.ComponentProps<typeof InputPrimitive>) {
  return (
    <InputPrimitive
      data-slot="skeuo-input"
      className={cn(
        "shadow-skeuo-recessed bg-skeuo-muted text-skeuo-foreground flex h-9 w-full min-w-0 rounded-md px-2.5 py-1 text-base transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-skeuo-foreground placeholder:text-skeuo-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skeuo-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:outline-2 aria-invalid:outline-skeuo-destructive md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { SkeuoInput }
