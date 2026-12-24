# empty-state comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Design intent

- Nothing here is a Bits primitive: Bits 2.23 ships no empty state, and the shape is presentation only,
  so the family is a thin compound on `div`, `h2`/`h3`/`h4` and `p`, with every visual decision expressed
  as registry classes. The five parts exist so a caller can compose the slots in reading order and omit the
  ones a given surface does not need, rather than pass a bag of optional props into one monolith.
- Every slot but the title is optional by intent. A minimal state is `Root` plus `Title` (a caption and one
  action covers most panels), `Media` is dropped entirely in dense lists and inline banners, and
  `Description` is the first thing to cut when the title already names the condition. `Action` is optional
  because the surrounding toolbar usually holds the affordance, and an empty panel that repeats the header's
  buttons is noise.
- `size` is a single knob that fans out to four ladders at once (`EMPTY_STATE_PADS`, `EMPTY_STATE_GAPS`,
  `EMPTY_STATE_MEDIA_SIZES` plus `EMPTY_STATE_ICON_SIZES`, `EMPTY_STATE_TITLE_SIZES`, `EMPTY_STATE_TEXT_SIZES`)
  so a state never ends up with a hero title over compact copy. Each ladder can still be overridden
  per part, which is why `pad`, `gap`, `size`, `weight` and `color` all accept a value that wins over the
  rung.

## EmptyStateRoot.svelte

- The container is a plain `div`, not a `section`: an empty panel is not landmark content and should not
  add a stop to the reader's landmark list.
- The role is conditional because `aria-label` has no host otherwise. A bare `div` has the implicit
  `generic` role, and Svelte flags `aria-label` on it, so a labelled state switches to `role="group"`,
  which is the weakest role that can be named. `live` takes precedence over `label` and lands on
  `role="status"`: an implicit polite live region, which is what a list that empties out while filtering
  needs. A state that is always on screen should leave `live` off, or the heading is re-announced on every
  unrelated DOM change.
- Vertical states get `box xcenter ycenter ta-c` plus a `measure-*` ceiling, so copy wraps at a readable
  line length instead of running edge to edge across a wide panel. `resolveMeasureClass` maps
  `measure-full` onto `wfull`, the only rung with no registry class of its own.
- Horizontal states deliberately ignore `gap` and `measure` and take a fixed `gap-md` inside `row wrap
  ycenter ta-l`: an inline banner is width-driven, so a line-length ceiling would fight the row, and one
  consistent gutter is what makes the banner read as a single line. The trailing edge is left to
  `EmptyState.Action`, which owns the auto margin.
- `surface` defaults to `vacant` and `pad` to the size rung, so the state sits flush inside a caller's card
  instead of nesting a panel in a panel. Both exist so the family also works standalone on a page.

## EmptyStateMedia.svelte

- `role="presentation"` on the container and `aria-hidden="true"` on the glyph wrapper: the illustration is
  decoration that echoes the heading, and a reader that announced both would say the same thing twice. The
  accessible name of the whole state comes from the title, never from the media.
- The framed tile is the `h-*` ladder plus `square`, so a tile stays square at every rung without a
  family-specific width token; `shape` only applies when the frame is on. `frame={false}` gives an unframed
  glyph for inline banners, where a second surface inside the state reads as a button.
- `children` replaces the glyph entirely, which is how a caller ships an illustration built from existing
  recipes. `icon={false}` suppresses the default `luInbox` without forcing the caller to author markup.
- Icon glyphs come from `@fractaldesign/icons`, so no inline SVG exists anywhere in the family.

## EmptyStateTitle.svelte

- The heading tag is chosen by `level` through `svelte:element` rather than hardcoded, so the state can be
  the panel's `h3` or, standalone on a route, an `h2`, and the document outline stays honest. `TAGS` is
  keyed by the exported level union, so an out-of-range level cannot reach the DOM.
- The part renders nothing when both `text` and `children` are absent. A title-less state is a caller
  mistake, and emitting an empty heading would inject a nameless outline entry into the page.
- Weight and ink are separate knobs because an inline banner wants `weight-600 text-primary` on a `text-bs`
  line while a hero wants the size ladder's default.

## EmptyStateDescription.svelte

- A real `p`, not a `span`, so the paragraph keeps its own accessible line and the base reset's leading
  (`lh15`) applies.
- In a horizontal state the paragraph takes `grow min0` so it swallows the leftover width and the action
  row is pushed to the trailing edge without a flex-basis value; in a stacked state it stays content
  width and inherits the root's measure ceiling.
- Same guard as the title: no `text` and no `children` means no element. Supporting copy is the most
  commonly omitted slot, and an empty paragraph would still consume a gap rung.

## EmptyStateAction.svelte

- `role="group"` with a fixed `aria-label="Suggested actions"`, because a run of buttons with nothing
  binding them together reads as a list of orphans. The name is not configurable: it describes the slot,
  not the caller's domain, and the label belongs on the root when a state needs naming at all.
- Not a `toolbar`: there is no roving tab stop here, the order carries no meaning, and `toolbar` would
  promise arrow-key handling the family does not implement.
- Vertical states centre the row with `xcenter`; horizontal states use `push-left`, which is the auto
  margin rather than a `ml-auto` token that does not exist in the registry. The row wraps, so two actions
  on a narrow panel stack instead of overflowing.
- The gap here is the inner gutter between buttons and comes from `EMPTY_STATE_INNER_GAPS`, one rung
  tighter than the root's own gutter, so the actions group visually apart from the copy.

## index.ts

- Five parts and no `EmptyState.Footer` or `EmptyState.Icon`: secondary hints are ordinary caller markup,
  and the glyph is a `Media` detail rather than its own slot.

## context.ts

- One context carrying `orientation`, `size` and `centered`, guarded by `has()` with a static fallback, so
  an orphan `EmptyState.Title` renders as a plain heading during SSR instead of throwing.
- Values are getters rather than snapshots, which is what lets a caller animate `size` or flip `orientation`
  and have the media, title and copy ladders follow without a re-mount.

## empty-state-tokens.ts

- Three rungs only (`sm`, `md`, `lg`): an empty panel is either compact, default or hero, and a longer
  ladder would invite a fourth rung that nothing in the product uses.
- The maps are plain `Record<EmptyStateSize, string>` so adding a rung is a type error until every ladder
  is filled; there is no runtime lookup that could silently fall back to a default class.

## FRACTALSTYLER GAPS

- `measure-full` is a member of the shared `Measure` union but has no registry class; the root routes it
  through `resolveMeasureClass`, which emits `wfull`. No component in this family invents a token for it.
- There is no dedicated media-tile ladder, so `EMPTY_STATE_MEDIA_SIZES` borrows the `h-*` height rung and
  pairs it with `square`. A first-class square dimension token would remove that pairing, but nothing in
  the registry offers one today.
