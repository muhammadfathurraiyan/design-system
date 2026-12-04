import * as React from "react"
import { cn } from "cn"
import { RiArrowDownSLine } from "@remixicon/react"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className="h-9 w-full min-w-0 appearance-none shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background rounded-md border border-skeuo-input py-1 pr-8 pl-2.5 text-sm transition-[color,box-shadow] outline-none select-none selection:bg-skeuo-primary selection:text-skeuo-primary-foreground placeholder:text-skeuo-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skeuo-ring disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:outline-2 aria-invalid:outline-skeuo-destructive data-[size=sm]:h-8"
        {...props}
      />
      <RiArrowDownSLine className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-skeuo-muted-foreground select-none" aria-hidden="true" data-slot="native-select-icon" />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-skeuo-popover text-skeuo-popover-foreground", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-skeuo-popover text-skeuo-popover-foreground", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
