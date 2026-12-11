<div class="hci-rust-bridge" data-hci-bridge="rust">
    @if ($error)
        <section class="hci-panel" style="padding: var(--hci-spacing-5);">
            <span class="hci-label hci-label--accent">Rust bridge offline</span>
            <p class="hci-mono" style="margin-top: var(--hci-spacing-3); color: var(--hci-color-status-error); font-size: var(--hci-fontSize-xs);">
                {{ $error }}
            </p>
            <p class="hci-mono" style="margin-top: var(--hci-spacing-2); color: var(--hci-color-foreground-muted); font-size: var(--hci-fontSize-2xs);">
                Start packages/rust/examples/server and set HCI_RUST_URL
            </p>
        </section>
    @else
        {!! $html !!}
    @endif
</div>
