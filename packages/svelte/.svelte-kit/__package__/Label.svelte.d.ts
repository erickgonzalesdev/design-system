import type { HTMLAttributes } from "svelte/elements";
type Tone = "primary" | "secondary" | "muted" | "accent";
interface Props extends HTMLAttributes<HTMLSpanElement> {
    tone?: Tone;
    uppercase?: boolean;
    children?: import("svelte").Snippet;
}
declare const Label: import("svelte").Component<Props, {}, "">;
type Label = ReturnType<typeof Label>;
export default Label;
//# sourceMappingURL=Label.svelte.d.ts.map