import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

function SkeuoInput({
  className,
  ...props
}: React.ComponentProps<typeof InputPrimitive>) {
  return (
    <InputPrimitive
      data-slot="skeuo-input"
      className={cn(
        "border-skeuo-input file:text-skeuo-foreground placeholder:text-skeuo-muted-foreground focus-visible:border-skeuo-ring focus-visible:ring-skeuo-ring/50 aria-invalid:border-skeuo-destructive aria-invalid:ring-skeuo-destructive/20 dark:bg-skeuo-input/30 dark:aria-invalid:border-skeuo-destructive/50 dark:aria-invalid:ring-skeuo-destructive/40 h-9 w-full min-w-0 rounded-md border bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { SkeuoInput };
