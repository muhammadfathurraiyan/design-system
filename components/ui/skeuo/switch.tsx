"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const skeuoSwitchVariants = cva(
  "peer group/switch relative inline-flex shrink-0 items-center rounded-full transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 bg-skeuo-input data-checked:bg-skeuo-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skeuo-ring aria-invalid:outline-2 aria-invalid:outline-skeuo-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px]",
  {
    variants: {
      size: {
        sm: "",
        default: "",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function SkeuoSwitch({
  className,
  size,
  ...props
}: SwitchPrimitive.Root.Props &
  VariantProps<typeof skeuoSwitchVariants>) {
  return (
    <SwitchPrimitive.Root
      data-slot="skeuo-switch"
      data-size={size}
      className={cn(skeuoSwitchVariants({ size, className }))}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="skeuo-switch-thumb"
        className={cn(
          "shadow-skeuo-raised-sm skeuo-fill-fade skeuo-fade-background bg-skeuo-background pointer-events-none block rounded-full transition-transform duration-75",
          "group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3",
          "group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)]",
          "group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0",
          "group-data-[size=default]/switch:rtl:data-checked:-translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:rtl:data-checked:-translate-x-[calc(100%-2px)]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { SkeuoSwitch, skeuoSwitchVariants }
