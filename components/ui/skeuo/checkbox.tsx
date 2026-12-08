"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { RiCheckLine } from "@remixicon/react";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer border-skeuo-input group-has-[:focus-visible]/field-label:not-data-checked:border-skeuo-input focus-visible:border-skeuo-ring focus-visible:ring-skeuo-ring/50 aria-invalid:border-skeuo-destructive aria-invalid:ring-skeuo-destructive/20 aria-invalid:aria-checked:border-skeuo-primary dark:bg-skeuo-input/30 dark:aria-invalid:border-skeuo-destructive/50 dark:aria-invalid:ring-skeuo-destructive/40 data-checked:border-skeuo-primary data-checked:bg-skeuo-primary data-checked:text-skeuo-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-skeuo-primary dark:data-checked:bg-skeuo-primary relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border shadow-xs transition-shadow outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <RiCheckLine />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
