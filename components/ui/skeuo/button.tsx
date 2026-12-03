import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const skeuoButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg text-sm font-medium whitespace-nowrap transition-[box-shadow,transform] duration-75 outline-none select-none skeuo-raised bg-raised text-foreground active:translate-y-px active:skeuo-recessed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-8 gap-1.5 px-3 text-xs",
        default: "h-9 gap-1.5 px-4",
        lg: "h-10 gap-2 px-5",
        icon: "size-9",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function SkeuoButton({
  className,
  size,
  pressed,
  ...props
}: ButtonPrimitive.Props & {
  size?: VariantProps<typeof skeuoButtonVariants>["size"]
  pressed?: boolean
}) {
  return (
    <ButtonPrimitive
      data-slot="skeuo-button"
      data-size={size}
      data-pressed={pressed || undefined}
      aria-pressed={pressed}
      className={cn(
        "data-pressed:translate-y-px data-pressed:skeuo-recessed",
        skeuoButtonVariants({ size, className })
      )}
      {...props}
    />
  )
}

export { SkeuoButton, skeuoButtonVariants }
