/* GENERATED FILE — do not edit by hand. Source: tokens/hci.tokens.json */
/* Run: node scripts/generate-tokens.mjs */
export const hciTokens = {
    "$schema": "./hci.tokens.schema.json",
    "name": "hci",
    "version": "0.1.0",
    "meta": {
        "description": "Shared HCI design tokens for Qt, React, Rails/Hotwire, and SvelteKit. Pure black surfaces, high-contrast signal color, no gray fills or gradient backgrounds.",
        "radius": 0,
        "theme": "dark"
    },
    "color": {
        "background": {
            "base": "#000000",
            "elevated": "#000000"
        },
        "surface": {
            "0": "#000000",
            "1": "#000000",
            "2": "#000000",
            "3": "#000000"
        },
        "border": {
            "subtle": "#2A3139",
            "default": "#3D4650",
            "strong": "#6B7785",
            "focus": "#FFB000"
        },
        "foreground": {
            "primary": "#E6E9ED",
            "secondary": "#B0B8C1",
            "muted": "#7A8490",
            "inverse": "#000000",
            "accent": "#FFB000"
        },
        "accent": {
            "default": "#FFB000",
            "strong": "#FF6A00",
            "soft": "#3D2E00",
            "on": "#000000"
        },
        "status": {
            "success": "#00E676",
            "warning": "#FFD600",
            "error": "#FF1744",
            "info": "#00B0FF"
        },
        "data": {
            "1": "#00E676",
            "2": "#00E5FF",
            "3": "#FFB000",
            "4": "#FF1744",
            "5": "#E040FB",
            "6": "#FFFFFF"
        }
    },
    "font": {
        "sans": "Geist, \"Geist-Variable\", ui-sans-serif, system-ui, sans-serif",
        "serif": "\"Instrument Serif\", ui-serif, Georgia, serif",
        "mono": "\"Geist Mono\", \"GeistMono-Variable\", ui-monospace, monospace"
    },
    "fontSize": {
        "2xs": "10px",
        "xs": "11px",
        "sm": "12px",
        "md": "13px",
        "base": "14px",
        "lg": "16px",
        "xl": "18px",
        "2xl": "20px",
        "3xl": "24px",
        "4xl": "32px"
    },
    "fontWeight": {
        "regular": "400",
        "medium": "500",
        "semibold": "600",
        "bold": "700"
    },
    "lineHeight": {
        "tight": "1.15",
        "snug": "1.25",
        "normal": "1.4",
        "data": "1"
    },
    "letterSpacing": {
        "tight": "-0.02em",
        "normal": "0",
        "wide": "0.06em",
        "label": "0.08em"
    },
    "spacing": {
        "0": "0px",
        "1": "2px",
        "2": "4px",
        "3": "6px",
        "4": "8px",
        "5": "12px",
        "6": "16px",
        "7": "20px",
        "8": "24px",
        "9": "32px",
        "10": "40px",
        "11": "48px",
        "12": "64px"
    },
    "size": {
        "control-xs": "20px",
        "control-sm": "24px",
        "control-md": "28px",
        "control-lg": "32px",
        "icon-sm": "12px",
        "icon-md": "16px",
        "icon-lg": "20px"
    },
    "borderWidth": {
        "hairline": "1px",
        "thick": "2px"
    },
    "radius": {
        "none": "0px"
    },
    "zIndex": {
        "base": "0",
        "panel": "10",
        "dropdown": "20",
        "overlay": "30",
        "modal": "40",
        "toast": "50"
    },
    "opacity": {
        "disabled": "0.4",
        "muted": "0.7",
        "hover": "0.92"
    }
};
/** Flat CSS custom-property map for runtime use. */
export const hciCssVars = {
    "--hci-color-background-base": "#000000",
    "--hci-color-background-elevated": "#000000",
    "--hci-color-surface-0": "#000000",
    "--hci-color-surface-1": "#000000",
    "--hci-color-surface-2": "#000000",
    "--hci-color-surface-3": "#000000",
    "--hci-color-border-subtle": "#2A3139",
    "--hci-color-border-default": "#3D4650",
    "--hci-color-border-strong": "#6B7785",
    "--hci-color-border-focus": "#FFB000",
    "--hci-color-foreground-primary": "#E6E9ED",
    "--hci-color-foreground-secondary": "#B0B8C1",
    "--hci-color-foreground-muted": "#7A8490",
    "--hci-color-foreground-inverse": "#000000",
    "--hci-color-foreground-accent": "#FFB000",
    "--hci-color-accent-default": "#FFB000",
    "--hci-color-accent-strong": "#FF6A00",
    "--hci-color-accent-soft": "#3D2E00",
    "--hci-color-accent-on": "#000000",
    "--hci-color-status-success": "#00E676",
    "--hci-color-status-warning": "#FFD600",
    "--hci-color-status-error": "#FF1744",
    "--hci-color-status-info": "#00B0FF",
    "--hci-color-data-1": "#00E676",
    "--hci-color-data-2": "#00E5FF",
    "--hci-color-data-3": "#FFB000",
    "--hci-color-data-4": "#FF1744",
    "--hci-color-data-5": "#E040FB",
    "--hci-color-data-6": "#FFFFFF",
    "--hci-font-sans": "Geist, \"Geist-Variable\", ui-sans-serif, system-ui, sans-serif",
    "--hci-font-serif": "\"Instrument Serif\", ui-serif, Georgia, serif",
    "--hci-font-mono": "\"Geist Mono\", \"GeistMono-Variable\", ui-monospace, monospace",
    "--hci-fontSize-2xs": "10px",
    "--hci-fontSize-xs": "11px",
    "--hci-fontSize-sm": "12px",
    "--hci-fontSize-md": "13px",
    "--hci-fontSize-base": "14px",
    "--hci-fontSize-lg": "16px",
    "--hci-fontSize-xl": "18px",
    "--hci-fontSize-2xl": "20px",
    "--hci-fontSize-3xl": "24px",
    "--hci-fontSize-4xl": "32px",
    "--hci-fontWeight-regular": "400",
    "--hci-fontWeight-medium": "500",
    "--hci-fontWeight-semibold": "600",
    "--hci-fontWeight-bold": "700",
    "--hci-lineHeight-tight": "1.15",
    "--hci-lineHeight-snug": "1.25",
    "--hci-lineHeight-normal": "1.4",
    "--hci-lineHeight-data": "1",
    "--hci-letterSpacing-tight": "-0.02em",
    "--hci-letterSpacing-normal": "0",
    "--hci-letterSpacing-wide": "0.06em",
    "--hci-letterSpacing-label": "0.08em",
    "--hci-spacing-0": "0px",
    "--hci-spacing-1": "2px",
    "--hci-spacing-2": "4px",
    "--hci-spacing-3": "6px",
    "--hci-spacing-4": "8px",
    "--hci-spacing-5": "12px",
    "--hci-spacing-6": "16px",
    "--hci-spacing-7": "20px",
    "--hci-spacing-8": "24px",
    "--hci-spacing-9": "32px",
    "--hci-spacing-10": "40px",
    "--hci-spacing-11": "48px",
    "--hci-spacing-12": "64px",
    "--hci-size-control-xs": "20px",
    "--hci-size-control-sm": "24px",
    "--hci-size-control-md": "28px",
    "--hci-size-control-lg": "32px",
    "--hci-size-icon-sm": "12px",
    "--hci-size-icon-md": "16px",
    "--hci-size-icon-lg": "20px",
    "--hci-borderWidth-hairline": "1px",
    "--hci-borderWidth-thick": "2px",
    "--hci-radius-none": "0px",
    "--hci-zIndex-base": "0",
    "--hci-zIndex-panel": "10",
    "--hci-zIndex-dropdown": "20",
    "--hci-zIndex-overlay": "30",
    "--hci-zIndex-modal": "40",
    "--hci-zIndex-toast": "50",
    "--hci-opacity-disabled": "0.4",
    "--hci-opacity-muted": "0.7",
    "--hci-opacity-hover": "0.92",
};
