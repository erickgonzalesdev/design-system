"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { hciFocusRingClass } from "@/registry/cockpit/lib/control";
import { cockpitGlyph } from "@/registry/cockpit/lib/glyphs";
import { cn } from "@/registry/cockpit/lib/utils";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center border border-input bg-background text-primary-foreground transition-colors data-checked:border-primary data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-40 data-indeterminate:border-primary data-indeterminate:bg-primary",
        hciFocusRingClass,
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center font-mono text-[10px] leading-none text-current data-unchecked:hidden"
      >
        {cockpitGlyph("check")}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
