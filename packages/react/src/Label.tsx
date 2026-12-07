import type { HTMLAttributes, ReactNode } from "react";

export type LabelProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tone?: "primary" | "secondary" | "muted" | "accent";
  uppercase?: boolean;
};

const tones = {
  primary: "var(--hci-color-foreground-primary)",
  secondary: "var(--hci-color-foreground-secondary)",
  muted: "var(--hci-color-foreground-muted)",
  accent: "var(--hci-color-foreground-accent)",
} as const;

export function Label({
  children,
  tone = "secondary",
  uppercase = true,
  className,
  style,
  ...rest
}: LabelProps) {
  return (
    <span
      className={["hci-label", className].filter(Boolean).join(" ")}
      style={{
        color: tones[tone],
        fontSize: "var(--hci-fontSize-xs)",
        fontWeight: 500,
        letterSpacing: "var(--hci-letterSpacing-label)",
        textTransform: uppercase ? "uppercase" : "none",
        lineHeight: "var(--hci-lineHeight-snug)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
