import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("skeuo-recessed animate-pulse rounded-md bg-inset", className)}
      {...props}
    />
  )
}

export { Skeleton }
