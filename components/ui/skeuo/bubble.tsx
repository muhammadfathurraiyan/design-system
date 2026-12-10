import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default:
          "*:data-[slot=bubble-content]:bg-skeuo-primary *:data-[slot=bubble-content]:shadow-skeuo *:data-[slot=bubble-content]:text-skeuo-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-skeuo-primary/80",
        secondary:
          "*:data-[slot=bubble-content]:bg-skeuo-secondary *:data-[slot=bubble-content]:shadow-skeuo skeuo-fill-fade skeuo-fade-secondary *:data-[slot=bubble-content]:text-skeuo-secondary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        muted:
          "*:data-[slot=bubble-content]:bg-skeuo-muted *:data-[slot=bubble-content]:shadow-skeuo skeuo-fill-fade skeuo-fade-muted *:data-[slot=bubble-content]:text-skeuo-muted-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
        tinted:
          "*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] *:data-[slot=bubble-content]:shadow-skeuo skeuo-fill-fade skeuo-fade-primary *:data-[slot=bubble-content]:text-skeuo-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.88_calc(c*0.5)_h)]",
        outline:
          "*:data-[slot=bubble-content]:border-skeuo-border *:data-[slot=bubble-content]:bg-skeuo-background *:data-[slot=bubble-content]:shadow-skeuo skeuo-fill-fade skeuo-fade-background [&>[data-slot=bubble-content]:is(button,a):hover]:bg-skeuo-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-skeuo-foreground",
        ghost:
          "border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-skeuo-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-skeuo-foreground",
        destructive:
          "*:data-[slot=bubble-content]:bg-skeuo-destructive/10 *:data-[slot=bubble-content]:shadow-skeuo skeuo-fill-fade skeuo-fade-destructive *:data-[slot=bubble-content]:text-skeuo-destructive [&>[data-slot=bubble-content]:is(button,a):hover]:bg-skeuo-destructive/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

function BubbleContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "w-fit max-w-full min-w-0 overflow-hidden rounded-xl px-3 py-2 text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-left [button,a]:transition-colors [button,a]:outline-none [button,a]:focus-visible:outline-2 [button,a]:focus-visible:outline-offset-2 [button,a]:focus-visible:outline-skeuo-ring",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "bubble-content",
    },
  })
}

const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-skeuo-background px-1.5 py-0.5 text-sm shadow-skeuo skeuo-fill-fade skeuo-fade-background has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "left-3",
        end: "right-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  )
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions }
