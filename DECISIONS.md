# Architectural Decisions

Settled decisions for `@fractaldesign/fractalsvelte-ui` (do not re-litigate across waves without user approval):

1. **Zero CSS shipped by `fractalsvelte-ui`**: Consumers import `@fractaldesign/fractalstyler/styles` only. Any genuinely missing primitive goes back to `fractalstyler` via the Gap Ladder, never into a library stylesheet or `custom.css` inside `fractalsvelte-ui`.
2. **`types.css` in `@layer types`**: `fractalstyler/src/lib/styles/types.css` is wrapped in `@layer types` so unlayered Fractalstyler utility classes passed via `class="..."` or component class props always override attribute defaults cleanly.
3. **Shipped Fractalstyler defaults (Q4 = Yes)**: The workbench uses `@fractaldesign/fractalstyler/styles` unmodified without overriding CSS variable values.
4. **Bits UI via NPM (`bits-ui` ^2.21.0) & Icons via NPM (`@fractaldesign/icons` ^0.1.0)**: Headless behavior, focus trapping, scroll locking, and positioning stay in `bits-ui`; we never fork Bits UI internals.
5. **Never mix `.floating` with Bits UI FloatingLayer**: Bits UI uses `@floating-ui/dom` for positioning. Never apply Fractalstyler's CSS-Anchor-based `.floating` class to Bits UI poppers.
6. **Compound namespace exports + subpath entry points**: Every family exports a compound namespace (`Button.Root`, `Dialog.Root`, etc.) from `@fractaldesign/fractalsvelte-ui/<component>` and re-exports from `@fractaldesign/fractalsvelte-ui`.
7. **`.modal-pos` for ARIA `<div role="dialog">` positioning**: `Dialog.Content` uses `.modal-pos` (fixed, inset 0, margin auto, fit-content height, responsive width cap `calc(100vw - var(--space-xl))`) combined with `measure-*` so outside-overlay clicks and responsive gutters work cleanly.
8. **Function bindings over `$effect` ping-pong**: Controlled controllers (`createPopupController`) wire into `BitsDialog.Root` using Svelte 5 function bindings (`bind:open={() => get, (v) => set}`) rather than bidirectional `$effect` sync.
9. **Semantic prop sub-unions (`src/lib/tokens.ts`)**: Narrow token axes per component role instead of exposing unfiltered unions (`ControlShape` vs `ContainerShape` excluding `round` on multi-line containers; `OverlaySurface` excluding `outlined`/`vacant` vs `InlineSurface`).
10. **Workbench responsive container (`clamp-xl px-bs` over `narrow-half`)**: Use `content-section clamp-xl px-bs py-lg min0` inside `.main-section.min0` so narrow desktop (`1040px`) and mobile (`390px`) viewports never overflow or clip controls without touching `fractalstyler`.
11. **Native `<select>` vertical centering**: Style native `<select>` controls with `py-sm px-sm text-sm lh12` rather than fixed `h-lg` so macOS Chromium keeps select labels vertically centered without custom CSS.
