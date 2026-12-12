/**
 * Shared HCI control chrome — keep focus / field / mono label classes DRY.
 * Import from atoms; do not restyle these at call sites.
 */

/** White focus ring used across interactive controls. */
export const hciFocusRingClass =
  "outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring";

/** Dense mono field control (input / select / textarea baseline). */
export const hciFieldControlClass =
  `w-full border border-input bg-background px-2 font-mono text-xs uppercase tracking-button text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-40 ${hciFocusRingClass}`;

/** Uppercase instrument label / caption. */
export const hciLabelClass =
  "font-mono text-xs font-medium uppercase tracking-label text-muted-foreground";

/** Dense mono data caption. */
export const hciCaptionClass =
  "font-mono text-xs uppercase tracking-button text-muted-foreground";

/** Disabled opacity shared by interactive atoms. */
export const hciDisabledClass = "disabled:pointer-events-none disabled:opacity-40";
