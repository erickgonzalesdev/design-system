import * as React from "react";
import {
  cockpitGlyph,
  type CockpitGlyphName,
} from "@/registry/cockpit/lib/glyphs";
import { cn } from "@/registry/cockpit/lib/utils";

type IconProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** Named Terminus glyph — see `cockpitGlyphs`. */
  name: CockpitGlyphName;
  /** Accessible name when the icon is not decorative. */
  label?: string;
};

/**
 * Cockpit icon = Terminus Unicode glyph. Sparingly — prefer labels/type.
 * Never Lucide / Phosphor / SVG pictograms in chrome.
 */
function Icon({ name, label, className, ...props }: IconProps) {
  const decorative = !label;
  return (
    <span
      data-slot="icon"
      data-glyph={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-mono leading-none select-none",
        className,
      )}
      aria-hidden={decorative ? true : undefined}
      aria-label={label}
      role={label ? "img" : undefined}
      {...props}
    >
      {cockpitGlyph(name)}
    </span>
  );
}

export { Icon };
