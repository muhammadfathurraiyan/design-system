import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const skeuoSwitchVariants = cva(
  "group/skeuo-switch relative inline-flex shrink-0 items-center rounded-full p-1 outline-none skeuo-recessed bg-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-6 w-10",
        default: "h-7 w-12",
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
          "skeuo-raised-sm bg-raised pointer-events-none block rounded-full transition-transform duration-75",
          "rtl:-translate-x-1 group-data-[size=sm]/skeuo-switch:size-4 group-data-[size=default]/skeuo-switch:size-5",
          "group-data-[size=sm]/skeuo-switch:data-checked:translate-x-4 group-data-[size=default]/skeuo-switch:data-checked:translate-x-5",
          "group-data-[size=sm]/skeuo-switch:rtl:data-checked:-translate-x-4 group-data-[size=default]/skeuo-switch:rtl:data-checked:-translate-x-5"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { SkeuoSwitch, skeuoSwitchVariants }
