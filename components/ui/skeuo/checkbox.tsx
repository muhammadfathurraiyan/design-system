"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { RiCheckLine } from "@remixicon/react";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer border-skeuo-input shadow-skeuo-raised-sm skeuo-fill-fade skeuo-fade-background bg-skeuo-background group-has-[:focus-visible]/field-label:not-data-checked:border-skeuo-input focus-visible:outline-skeuo-ring aria-invalid:outline-skeuo-destructive aria-invalid:aria-checked:border-skeuo-primary data-checked:border-skeuo-primary data-checked:bg-skeuo-primary data-checked:text-skeuo-primary-foreground data-checked:shadow-skeuo-raised-primary-sm relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-shadow outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:outline-2",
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
