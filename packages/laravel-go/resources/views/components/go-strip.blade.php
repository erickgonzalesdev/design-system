<div class="hci-go-bridge" data-hci-bridge="go">
    @if ($error)
        <section class="hci-panel" style="padding: var(--hci-spacing-5);">
            <span class="hci-label hci-label--accent">Go bridge offline</span>
            <p class="hci-mono" style="margin-top: var(--hci-spacing-3); color: var(--hci-color-status-error); font-size: var(--hci-fontSize-xs);">
                {{ $error }}
            </p>
            <p class="hci-mono" style="margin-top: var(--hci-spacing-2); color: var(--hci-color-foreground-muted); font-size: var(--hci-fontSize-2xs);">
                Start packages/go/examples/server and set HCI_GO_URL
            </p>
        </section>
    @else
        {!! $html !!}
    @endif
</div>
