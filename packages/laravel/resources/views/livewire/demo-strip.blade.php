<x-hci-panel style="padding: var(--hci-spacing-5); display: grid; gap: var(--hci-spacing-5);">
    <div style="display: flex; justify-content: space-between; align-items: center;">
        <x-hci-label>Laravel + Livewire</x-hci-label>
        <x-hci-label tone="muted">Demo strip</x-hci-label>
    </div>

    <div
        role="tablist"
        aria-label="Modes"
        style="display: flex; align-items: center; border: 1px solid var(--hci-color-border-default);"
    >
        @foreach ($modes as $m)
            <x-hci-button
                size="sm"
                variant="ghost"
                wire:click="selectMode('{{ $m }}')"
                role="tab"
                aria-selected="{{ $mode === $m ? 'true' : 'false' }}"
                @style([
                    'color: var(--hci-color-accent-default); background: var(--hci-color-accent-soft)' => $mode === $m,
                ])
            >
                {{ $m }}
            </x-hci-button>
        @endforeach
        <span
            class="hci-mono"
            style="margin-left: auto; padding: 0 var(--hci-spacing-4); color: var(--hci-color-foreground-muted); font-size: var(--hci-fontSize-2xs);"
        >
            MODE · {{ $mode }}
        </span>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: var(--hci-spacing-3); align-items: center;">
        <x-hci-button
            size="sm"
            :variant="$armed ? 'accent' : 'default'"
            wire:click="toggleArm"
        >
            {{ $armed ? 'Disarm' : 'Arm' }}
        </x-hci-button>

        <x-hci-button
            size="sm"
            variant="accent"
            wire:click="capture"
            :disabled="! $armed"
        >
            Capture
        </x-hci-button>

        <x-hci-label :tone="$armed ? 'accent' : 'muted'">
            {{ $armed ? 'Armed' : 'Safe' }}
        </x-hci-label>

        <span
            class="hci-mono"
            style="font-size: var(--hci-fontSize-2xs); color: var(--hci-color-foreground-muted);"
        >
            FRAMES {{ str_pad((string) $frames, 3, '0', STR_PAD_LEFT) }}
        </span>
    </div>
</x-hci-panel>
