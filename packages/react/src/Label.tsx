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
      className={[
        "hci-label",
        tone === "secondary" ? "" : `hci-label--${tone}`,
        uppercase ? "" : "hci-label--plain",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        color: tones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
