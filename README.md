# HCI Design System

This document serves as both the project README and the primary context file for design and implementation decisions.

Shared visual language and interaction surface for the HCI suite. Designed to be implemented consistently in both **Qt** (native C++ stack) and **React** (web / Tauri stack).

## Principles

- **HCI-first.** Visual density and clarity support the dual interaction model (modal keyboard + high-density mouse chording).
- **Brutalist / Swiss.** Sharp geometry, no decoration that does not carry information.
- **Functionalist.** Form follows function. Minimal only where it does not remove essential capability.
- **Information density.** Influenced by Tufte for data-heavy views. Prefer direct manipulation and visible state over hidden menus.
- **Coherent across domains.** The same visual language must work for a DAW, video editor, photo editor, and future tools.

## Constraints

- No rounded corners.
- No soft or pastel colors. Sharp geometry and saturated colors only.
- Typography: **Geist** for sans-serif; **Instrument Serif** used sparingly for serif.
- High contrast, readable at small sizes, suitable for dense instrument-like interfaces.

## Influences

Geist design system, Nerv-UI, Plasticity CAD website, fighter jet / mech cockpits, air traffic control, mission control, radar / sonar displays (PPI, A/B/C-scopes), NORAD / SAGE graphics, Apollo Mission Control, vintage medical displays, Solvespace, storage-tube displays.

## Implementations

This repository defines the shared design language. Concrete implementations live in:

- **Qt** — stylesheets, QPalette, custom widgets, or QML components for the native C++ stack.
- **React** — CSS variables, theme provider, or component library for the web / Tauri stack.

See `CONTEXT.md` for design tokens, color roles, spacing, typography scale, and implementation notes for both targets.

## Status

Early. Tokens and rules are defined at a high level so both stacks can begin implementing without waiting for a complete component library.
