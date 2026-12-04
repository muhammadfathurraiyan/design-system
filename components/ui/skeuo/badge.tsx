import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge shadow-skeuo-raised-sm inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skeuo-ring has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:outline-2 aria-invalid:outline-skeuo-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "shadow-skeuo-raised-primary-sm bg-skeuo-primary text-skeuo-primary-foreground [a]:hover:bg-skeuo-primary/80",
        secondary:
          "bg-skeuo-secondary text-skeuo-secondary-foreground [a]:hover:bg-skeuo-secondary/80",
        destructive:
          "bg-skeuo-destructive/10 text-skeuo-destructive focus-visible:outline-skeuo-destructive [a]:hover:bg-skeuo-destructive/20",
        outline:
          "bg-skeuo-background border border-skeuo-input text-skeuo-foreground [a]:hover:bg-skeuo-muted [a]:hover:text-skeuo-muted-foreground",
        ghost: "hover:bg-skeuo-muted hover:text-skeuo-muted-foreground",
        link: "text-skeuo-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
