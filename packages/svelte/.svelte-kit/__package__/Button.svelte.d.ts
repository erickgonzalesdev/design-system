import type { HTMLButtonAttributes } from "svelte/elements";
type Variant = "default" | "accent" | "ghost";
type Size = "sm" | "md" | "lg";
interface Props extends HTMLButtonAttributes {
    variant?: Variant;
    size?: Size;
    children?: import("svelte").Snippet;
}
declare const Button: import("svelte").Component<Props, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
//# sourceMappingURL=Button.svelte.d.ts.map