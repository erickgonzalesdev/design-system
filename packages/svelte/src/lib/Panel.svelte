<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  type PanelTag = "div" | "section" | "aside" | "header" | "footer";

  interface Props extends HTMLAttributes<HTMLElement> {
    as?: PanelTag;
    flush?: boolean;
    children?: import("svelte").Snippet;
  }

  let {
    as = "section",
    flush = false,
    class: className = "",
    children,
    ...rest
  }: Props = $props();

  const classes = $derived(
    ["hci-panel", flush ? "hci-panel--flush" : "", className].filter(Boolean).join(" "),
  );
</script>

<svelte:element this={as} class={classes} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</svelte:element>
