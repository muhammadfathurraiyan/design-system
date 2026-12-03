import { cn } from "cn"
import { RiLoaderLine } from "@remixicon/react"

function Spinner({
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children">) {
  return (
    <RiLoaderLine data-slot="spinner" role="status" aria-label="Loading" className={cn("skeuo-raised-sm size-4 animate-spin rounded-full", className)} {...props} />
  )
}

export { Spinner }
