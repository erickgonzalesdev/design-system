# HCI Design System — Rails + Hotwire

Rails engine that ships HCI CSS tokens/chrome, view helpers, ERB partials, and Stimulus controllers.

## Install

In the host app `Gemfile`:

```ruby
gem "hci-design-system", path: "../design-system/packages/rails"
# or
# gem "hci-design-system", git: "https://github.com/erickgonzalesdev/design-system.git", glob: "packages/rails/*.gemspec"
```

```bash
bundle install
```

### Styles (Propshaft / Sprockets)

In `app/assets/stylesheets/application.css` (or your CSS entry):

```css
/*
 *= require hci/tokens
 *= require hci/components
 */
```

Or with CSS bundling / Propshaft:

```css
@import "hci/tokens.css";
@import "hci/components.css";
```

In the layout:

```erb
<%= hci_stylesheet_tags %>
```

Load **Geist** / **Geist Mono** in the host app (self-host or npm). Do not use Instrument Serif in default chrome.

### Stimulus (Hotwire)

With Importmap, the engine pins `controllers/hci/*`. Register them in your Stimulus index (Rails 7+/8 default eager-load of `controllers/**` usually picks them up as `hci--mode` and `hci--arm`).

Controller identifiers:

| File | Identifier |
| --- | --- |
| `mode_controller.js` | `hci--mode` |
| `arm_controller.js` | `hci--arm` |

## Helpers

```erb
<%= hci_button "Capture", variant: :accent, size: :sm %>
<%= hci_button "Open", href: project_path(@project) %>

<%= hci_panel do %>
  <%= hci_label "Inspector", tone: :accent %>
  <p class="hci-mono">CH-A · LOCK</p>
<% end %>

<%= hci_label "Safe", tone: :muted %>
```

Partials: `hci/button`, `hci/panel`, `hci/label`, plus `hci/demo_strip` for a quick smoke UI.

## Rules

- Backgrounds stay `#000000` — no gray fills, no gradient backgrounds
- `border-radius: 0`
- Geist first; serif almost never
- Visible state only — Stimulus controllers keep mode/arm selection explicit

## Sync from tokens

From the monorepo root:

```bash
npm run tokens
```

This refreshes `vendor/assets/stylesheets/hci/tokens.css` from `tokens/hci.tokens.json`.
