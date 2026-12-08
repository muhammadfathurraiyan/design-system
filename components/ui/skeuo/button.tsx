import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none active:not-aria-[haspopup]:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skeuo-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:outline-2 aria-invalid:outline-skeuo-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "shadow-skeuo-raised skeuo-fade-primary skeuo-fill-fade bg-skeuo-primary text-skeuo-primary-foreground hover:opacity-80",
        secondary:
          "shadow-skeuo-raised skeuo-fill-fade skeuo-fade-secondary bg-skeuo-secondary text-skeuo-secondary-foreground hover:opacity-80",
        outline:
          "border-skeuo-border border bg-skeuo-background hover:bg-skeuo-muted hover:text-skeuo-foreground aria-expanded:bg-skeuo-muted aria-expanded:text-skeuo-foreground dark:border-skeuo-input dark:bg-skeuo-input/30 dark:hover:bg-skeuo-input/50",
        ghost: "bg-transparent hover:bg-skeuo-muted",
        destructive:
          "shadow-skeuo-raised skeuo-fill-fade skeuo-fade-destructive bg-skeuo-destructive text-skeuo-destructive-foreground hover:opacity-80",
        link: "bg-transparent underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
        lg: "h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-9",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size,
  pressed,
  ...props
}: ButtonPrimitive.Props & {
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  pressed?: boolean;
}) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-pressed={pressed || undefined}
      aria-pressed={pressed}
      className={cn(
        "data-pressed:translate-y-px",
        buttonVariants({ variant, size, className }),
      )}
      {...props}
    />
  );
}

/**
 * Maps flat-button `variant` values to skeuomorphic skin classes, for ported
 * composites whose flat API exposed `variant`.
 */
const variantSkin = {
  default: "",
  outline: "border border-skeuo-input",
  secondary: " bg-skeuo-muted",
  ghost:
    "bg-transparent shadow-none hover:bg-skeuo-accent hover:text-skeuo-foreground",
  destructive: "text-skeuo-destructive",
  link: "text-skeuo-primary underline-offset-4 hover:underline",
} as const;

type ButtonVariant = keyof typeof variantSkin;

export {
  Button,
  buttonVariants,
  variantSkin,
  type ButtonVariant,
  Button as SkeuoButton,
  buttonVariants as skeuoButtonVariants,
};
