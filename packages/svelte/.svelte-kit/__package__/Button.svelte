<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";

  type Variant = "default" | "accent" | "ghost";
  type Size = "sm" | "md" | "lg";

  interface Props extends HTMLButtonAttributes {
    variant?: Variant;
    size?: Size;
    children?: import("svelte").Snippet;
  }

  let {
    variant = "default",
    size = "md",
    class: className = "",
    type = "button",
    children,
    ...rest
  }: Props = $props();

  const classes = $derived(
    [
      "hci-button",
      `hci-button--${variant}`,
      size === "md" ? "" : `hci-button--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<button {type} class={classes} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</button>
