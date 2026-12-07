import type { CSSProperties, ReactNode } from "react";
import { hciCssVars } from "./tokens.generated";

export type HciProviderProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/**
 * Applies HCI CSS variables to a subtree. Import `@hci/react/styles.css`
 * (or `@hci/css`) once at the app root for global base rules.
 */
export function HciProvider({ children, className, style }: HciProviderProps) {
  return (
    <div
      className={["hci-root", className].filter(Boolean).join(" ")}
      style={{ ...hciCssVars, ...style } as CSSProperties}
      data-hci-theme="dark"
    >
      {children}
    </div>
  );
}
