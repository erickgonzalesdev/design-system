# HCI Design System — Laravel + Livewire

Composer package with Blade components, published CSS, and an optional Livewire demo strip.

## Install

```bash
composer require hci/design-system:* --prefer-source
```

Path repository in the host `composer.json`:

```json
{
  "repositories": [
    { "type": "path", "url": "../design-system/packages/laravel" }
  ],
  "require": {
    "hci/design-system": "*"
  }
}
```

Publish CSS:

```bash
php artisan vendor:publish --tag=hci-assets
```

In your layout (`resources/views/layouts/app.blade.php`):

```blade
@include('hci::styles')
{{-- Load Geist / Geist Mono in the host app. --}}
@livewireStyles
...
@livewireScripts
```

## Blade

```blade
<x-hci-button variant="accent" size="sm">Capture</x-hci-button>
<x-hci-button href="{{ route('projects.show', $project) }}">Open</x-hci-button>

<x-hci-panel>
    <x-hci-label tone="accent">Inspector</x-hci-label>
    <p class="hci-mono">CH-A · LOCK</p>
</x-hci-panel>
```

## Livewire

Requires `livewire/livewire` ^3:

```blade
<livewire:hci.demo-strip />
```

## Rules

- Backgrounds `#000000` only — no gray fills / gradient backgrounds
- `border-radius: 0`
- Geist first; Instrument Serif almost never
- Visible mode / armed / focus state only

## Sync from tokens

From the monorepo root:

```bash
npm run tokens
```

Refreshes `resources/css/{tokens,components}.css` from `tokens/hci.tokens.json`.
