<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  type Tone = "primary" | "secondary" | "muted" | "accent";

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    tone?: Tone;
    uppercase?: boolean;
    children?: import("svelte").Snippet;
  }

  let {
    tone = "secondary",
    uppercase = true,
    class: className = "",
    children,
    ...rest
  }: Props = $props();

  const classes = $derived(
    [
      "hci-label",
      tone === "secondary" ? "" : `hci-label--${tone}`,
      uppercase ? "" : "hci-label--plain",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<span class={classes} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</span>
