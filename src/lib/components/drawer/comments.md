# drawer comments

Documentation text lives here because `src/` files carry no comments. Each entry names the file and the member it describes.

## DrawerRoot.svelte

- `Drawer.Root` is Bits UI `Dialog.Root` (Bits ships no standalone drawer; the drawer is a positioned dialog, which is what the family contract intends). Focus trapping, scroll locking, focus restore, and Escape routing all come from Bits unchanged.
- The `controller` prop follows the same function-binding pattern as `Dialog.Root` (DECISIONS 8): when a `createDrawerController()` handle is bound, the handle owns the open state and `bind:open` writes through `syncOpen`; otherwise the local bindable `open` wins.

## DrawerContent.svelte

- Bits emits `data-starting-style` and `data-ending-style` on the content while entering and exiting. Fractalstyler's `types.css` maps those attributes to `opacity: 0; scale: var(--enter-scale, 0.96); translate: var(--enter-x, 0) var(--enter-y, 0)`, so the only thing a sheet needs is the right custom property values; that is the sanctioned attachment escape hatch (see `drawer-entrance.ts`), not a `style=` attribute.
- Placement recipe: `layer dialog sheet z-modal` plus one of `.dialog.sheet.at-left / .at-right / .at-top / .at-bottom`. `layer` supplies `position: fixed; inset: auto`; the `at-*` sheet modifier re-pins the inset to the chosen edge and fixes the cross dimension (`height: 100dvh` for the sides, `width: 100vw` for top and bottom). The generic `.at-*` names in the registry also exist as `.floating` modifiers, but on this element they only match through the `.dialog.sheet.at-*` rule.
- A `width-*` or `h-*` rung never goes on the content itself: `.dialog.sheet` (two-class specificity) would override its `max-width`. The rung lives on the inner `[data-slot="drawer-panel"]` div (`box grow min0` plus the rung), and the auto-inset sheet shrink-to-fits to that contribution, clamped by the viewport caps from `.sheet`.
- `side` is logical (`start` / `end`); Fractalstyler's sheet vocabulary is physical, so `start` maps to the left edge and `end` to the right. There are no writing-mode-aware sheet classes to map to; see FRACTALSTYLER GAPS in the wave report.
- `width` applies when `side` is `start` or `end`, and `height` when it is `top` or `bottom`; the unused axis always spans the viewport via the `at-*` inset.
- `data-side` (left / right / top / bottom) is set so the existing `[data-side]` entry-nudge rules in `types.css` could theme the sheet; the attachment overrides those vars with the full `-100%` / `100%` edge offset and pins `--enter-scale: 1` for a pure slide instead of the dialog scale pop.
- `dismissible` mirrors `Dialog.Content`: it does not remove Bits' dismissal wiring; it `preventDefault()`s the Escape or outside pointer event and reports through `onDismissAttempt`, so a blocked attempt can shake or log instead of closing.

## drawer-entrance.ts

- `sheetEntrance(side)` is a Svelte 5 attachment that sets `--enter-x`, `--enter-y`, and `--enter-scale` on the sheet node for the given edge. Re-attaches when `side` changes. Same pattern as `src/lib/internal/size-var.svelte.ts`.

## drawer-tokens.ts

- `DRAWER_EDGE_CLASS` maps the logical `DrawerSide` union onto the four `.dialog.sheet.at-*` placement classes, and `DRAWER_ENTRY_OFFSET` onto the entry translate values consumed by `[data-starting-style]` / `[data-ending-style]`.

## Reused Dialog parts

- `Trigger`, `Portal`, `Overlay`, `Header`, `Title`, `Description`, `Body`, `Footer`, and `Close` are the exact files from `src/lib/components/dialog/`, matching the wave 3 note to reuse the dialog parts that already do portal, overlay, title, and description work. Their `data-slot` attributes therefore still read `dialog-*`; nothing in Fractalstyler's CSS keys sheet styling off those slots except the dialog entrance rules, which are desirable here.
- The overlay keeps `fixed cover z-modal bg-scrim backdrop-blur`, and `[data-dialog-overlay] { --enter-scale: 1 }` keeps the backdrop fading without scaling while the sheet slides.
- `.slide-unlock`, snap points, drag-to-resize, and a draggable grab handle were not ported from the negentropy and arcui references: Bits gives no drawer primitives, the registry has no edge-utility or keyframe vocabulary for gesture snapping, and inventing that behaviour here would be fake headless claims. The bottom sheet is the `side="bottom"` configuration of the same parts.
