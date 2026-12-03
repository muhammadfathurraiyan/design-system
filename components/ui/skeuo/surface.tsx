import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const surfaceVariants = cva("", {
  variants: {
    variant: {
      raised: "skeuo-raised bg-raised",
      inset: "skeuo-recessed bg-inset",
    },
  },
  defaultVariants: {
    variant: "raised",
  },
})

function SkeuoSurface({
  className,
  variant,
  render,
  ...props
}: useRender.ComponentProps<"div"> &
  VariantProps<typeof surfaceVariants>) {
  const defaultProps = {
    "data-slot": "skeuo-surface",
    className: cn(
      "rounded-xl",
      surfaceVariants({ variant, className })
    ),
  } as const

  return useRender({
    render: render ?? <div />,
    props: mergeProps(defaultProps, props),
  })
}

function SkeuoReadout({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeuo-readout"
      className={cn(
        "skeuo-recessed bg-inset text-foreground rounded-lg px-3 py-2 font-semibold tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { SkeuoSurface, SkeuoReadout, surfaceVariants }
