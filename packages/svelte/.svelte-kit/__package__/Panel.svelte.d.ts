import type { HTMLAttributes } from "svelte/elements";
type PanelTag = "div" | "section" | "aside" | "header" | "footer";
interface Props extends HTMLAttributes<HTMLElement> {
    as?: PanelTag;
    flush?: boolean;
    children?: import("svelte").Snippet;
}
declare const Panel: import("svelte").Component<Props, {}, "">;
type Panel = ReturnType<typeof Panel>;
export default Panel;
//# sourceMappingURL=Panel.svelte.d.ts.map