import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "default" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
};

const sizeVars = {
  sm: {
    height: "var(--hci-size-control-sm)",
    padding: "0 var(--hci-spacing-4)",
    fontSize: "var(--hci-fontSize-xs)",
  },
  md: {
    height: "var(--hci-size-control-md)",
    padding: "0 var(--hci-spacing-5)",
    fontSize: "var(--hci-fontSize-sm)",
  },
  lg: {
    height: "var(--hci-size-control-lg)",
    padding: "0 var(--hci-spacing-6)",
    fontSize: "var(--hci-fontSize-md)",
  },
} as const;

export function Button({
  children,
  variant = "default",
  size = "md",
  className,
  style,
  type = "button",
  ...rest
}: ButtonProps) {
  const variantStyle =
    variant === "accent"
      ? {
          background: "var(--hci-color-accent-default)",
          color: "var(--hci-color-accent-on)",
          borderColor: "var(--hci-color-accent-default)",
          fontWeight: 600 as const,
        }
      : variant === "ghost"
        ? {
            background: "transparent",
            color: "var(--hci-color-foreground-secondary)",
            borderColor: "transparent",
          }
        : {
            background: "var(--hci-color-surface-2)",
            color: "var(--hci-color-foreground-primary)",
            borderColor: "var(--hci-color-border-default)",
          };

  return (
    <button
      type={type}
      className={["hci-button", `hci-button--${variant}`, className]
        .filter(Boolean)
        .join(" ")}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--hci-spacing-2)",
        borderWidth: "var(--hci-borderWidth-hairline)",
        borderStyle: "solid",
        borderRadius: 0,
        cursor: "pointer",
        letterSpacing: "var(--hci-letterSpacing-wide)",
        textTransform: "uppercase",
        ...sizeVars[size],
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
