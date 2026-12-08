export declare const hciTokens: {
    readonly $schema: "./hci.tokens.schema.json";
    readonly name: "hci";
    readonly version: "0.1.0";
    readonly meta: {
        readonly description: "Shared HCI design tokens for Qt, React, Rails/Hotwire, and SvelteKit. Pure black surfaces, high-contrast signal color, no gray fills or gradient backgrounds.";
        readonly radius: 0;
        readonly theme: "dark";
    };
    readonly color: {
        readonly background: {
            readonly base: "#000000";
            readonly elevated: "#000000";
        };
        readonly surface: {
            readonly "0": "#000000";
            readonly "1": "#000000";
            readonly "2": "#000000";
            readonly "3": "#000000";
        };
        readonly border: {
            readonly subtle: "#2A3139";
            readonly default: "#3D4650";
            readonly strong: "#6B7785";
            readonly focus: "#FFB000";
        };
        readonly foreground: {
            readonly primary: "#E6E9ED";
            readonly secondary: "#B0B8C1";
            readonly muted: "#7A8490";
            readonly inverse: "#000000";
            readonly accent: "#FFB000";
        };
        readonly accent: {
            readonly default: "#FFB000";
            readonly strong: "#FF6A00";
            readonly soft: "#3D2E00";
            readonly on: "#000000";
        };
        readonly status: {
            readonly success: "#00E676";
            readonly warning: "#FFD600";
            readonly error: "#FF1744";
            readonly info: "#00B0FF";
        };
        readonly data: {
            readonly "1": "#00E676";
            readonly "2": "#00E5FF";
            readonly "3": "#FFB000";
            readonly "4": "#FF1744";
            readonly "5": "#E040FB";
            readonly "6": "#FFFFFF";
        };
    };
    readonly font: {
        readonly sans: "Geist, \"Geist-Variable\", ui-sans-serif, system-ui, sans-serif";
        readonly serif: "\"Instrument Serif\", ui-serif, Georgia, serif";
        readonly mono: "\"Geist Mono\", \"GeistMono-Variable\", ui-monospace, monospace";
    };
    readonly fontSize: {
        readonly "2xs": "10px";
        readonly xs: "11px";
        readonly sm: "12px";
        readonly md: "13px";
        readonly base: "14px";
        readonly lg: "16px";
        readonly xl: "18px";
        readonly "2xl": "20px";
        readonly "3xl": "24px";
        readonly "4xl": "32px";
    };
    readonly fontWeight: {
        readonly regular: "400";
        readonly medium: "500";
        readonly semibold: "600";
        readonly bold: "700";
    };
    readonly lineHeight: {
        readonly tight: "1.15";
        readonly snug: "1.25";
        readonly normal: "1.4";
        readonly data: "1";
    };
    readonly letterSpacing: {
        readonly tight: "-0.02em";
        readonly normal: "0";
        readonly wide: "0.06em";
        readonly label: "0.08em";
    };
    readonly spacing: {
        readonly "0": "0px";
        readonly "1": "2px";
        readonly "2": "4px";
        readonly "3": "6px";
        readonly "4": "8px";
        readonly "5": "12px";
        readonly "6": "16px";
        readonly "7": "20px";
        readonly "8": "24px";
        readonly "9": "32px";
        readonly "10": "40px";
        readonly "11": "48px";
        readonly "12": "64px";
    };
    readonly size: {
        readonly "control-xs": "20px";
        readonly "control-sm": "24px";
        readonly "control-md": "28px";
        readonly "control-lg": "32px";
        readonly "icon-sm": "12px";
        readonly "icon-md": "16px";
        readonly "icon-lg": "20px";
    };
    readonly borderWidth: {
        readonly hairline: "1px";
        readonly thick: "2px";
    };
    readonly radius: {
        readonly none: "0px";
    };
    readonly zIndex: {
        readonly base: "0";
        readonly panel: "10";
        readonly dropdown: "20";
        readonly overlay: "30";
        readonly modal: "40";
        readonly toast: "50";
    };
    readonly opacity: {
        readonly disabled: "0.4";
        readonly muted: "0.7";
        readonly hover: "0.92";
    };
};
export type HciTokens = typeof hciTokens;
/** Flat CSS custom-property map for runtime use. */
export declare const hciCssVars: Record<string, string>;
//# sourceMappingURL=tokens.generated.d.ts.map