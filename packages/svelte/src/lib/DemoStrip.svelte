<script lang="ts">
  import Button from "./Button.svelte";
  import Label from "./Label.svelte";
  import Panel from "./Panel.svelte";

  const modes = ["EDIT", "TRANSPORT", "SCOPE"] as const;

  let mode = $state<(typeof modes)[number]>("EDIT");
  let armed = $state(false);
  let frames = $state(0);
</script>

<Panel style="padding: var(--hci-spacing-5); display: grid; gap: var(--hci-spacing-5);">
  <div style="display: flex; justify-content: space-between; align-items: center;">
    <Label>SvelteKit</Label>
    <Label tone="muted">Demo strip</Label>
  </div>

  <div
    style="display: flex; align-items: center; border: 1px solid var(--hci-color-border-default);"
    role="tablist"
    aria-label="Modes"
  >
    {#each modes as m}
      <Button
        size="sm"
        variant="ghost"
        class={mode === m ? "is-active" : ""}
        style={mode === m
          ? "color: var(--hci-color-accent-default); background: var(--hci-color-accent-soft);"
          : undefined}
        onclick={() => (mode = m)}
        role="tab"
        aria-selected={mode === m}
      >
        {m}
      </Button>
    {/each}
    <span
      class="hci-mono"
      style="margin-left: auto; padding: 0 var(--hci-spacing-4); color: var(--hci-color-foreground-muted); font-size: var(--hci-fontSize-2xs);"
    >
      MODE · {mode}
    </span>
  </div>

  <div style="display: flex; flex-wrap: wrap; gap: var(--hci-spacing-3); align-items: center;">
    <Button
      size="sm"
      variant={armed ? "accent" : "default"}
      onclick={() => (armed = !armed)}
    >
      {armed ? "Disarm" : "Arm"}
    </Button>
    <Button
      size="sm"
      variant="accent"
      disabled={!armed}
      onclick={() => (frames += 1)}
    >
      Capture
    </Button>
    <Label tone={armed ? "accent" : "muted"}>{armed ? "Armed" : "Safe"}</Label>
    <span
      class="hci-mono"
      style="font-size: var(--hci-fontSize-2xs); color: var(--hci-color-foreground-muted);"
    >
      FRAMES {String(frames).padStart(3, "0")}
    </span>
  </div>
</Panel>
