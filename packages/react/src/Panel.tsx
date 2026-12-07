import type { HTMLAttributes, ReactNode } from "react";

export type PanelProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  level?: 0 | 1 | 2 | 3;
  as?: "div" | "section" | "aside" | "header" | "footer";
  bordered?: boolean;
};

const surfaces = {
  0: "var(--hci-color-surface-0)",
  1: "var(--hci-color-surface-1)",
  2: "var(--hci-color-surface-2)",
  3: "var(--hci-color-surface-3)",
} as const;

export function Panel({
  children,
  level = 1,
  as: Tag = "section",
  bordered = true,
  className,
  style,
  ...rest
}: PanelProps) {
  return (
    <Tag
      className={["hci-panel", className].filter(Boolean).join(" ")}
      style={{
        background: surfaces[level],
        border: bordered
          ? "var(--hci-borderWidth-hairline) solid var(--hci-color-border-default)"
          : "none",
        borderRadius: 0,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
