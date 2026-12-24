# banner comments

Documentation prose kept out of the source files. Each entry names the file and the member it
describes.

## Why a `banner` family at all

- `alert` is an inline, assertive message block: `role="alert"`, no dismiss state, sized to its
  content and dropped next to the thing it describes. `toast` is a transient floating overlay.
  `banner` is the third feedback shape: a full-width strip that spans the layout, sits above page
  content (often pinned at the top), stays until the user dismisses it or the condition clears, and
  is announced as a named region rather than shouted through a live region. The class recipes here
  are deliberately its own: solid tone fills with an inverse foreground, horizontal row layout,
  sticky and entrance handling — none of which `alert` exposes.
- The registry slots it in `feedback` with the alias `announcement-bar`, which is exactly the
  shape this is: marketing notices, maintenance windows, "you are in demo mode" strips.

## BannerRoot.svelte

- The root owns all state: `tone`, `size`, `shape`, `sticky`, `dismissible`, bindable `open`, and
  the labels. The parts are presentational and read only what they need through context, the same
  split `data-table` uses.
- `open` is `$bindable(true)` and every internal write goes through `setOpen`, which also fires
  `onOpenChange` — so a host binding `bind:open` and a host listening only to the callback both see
  every change, including Escape and the built-in close button.
- The strip renders nothing when closed (`{#if open}`) rather than hiding a mounted node: there is
  no registered `display`-toggling motion pair, and a collapsed strip must not hold layout space.
  The trade-off is no exit animation; see the gaps at the end.
- Escape: `onkeydown` lives on the strip itself. Because the region is reachable by tabbing to the
  dismiss button or the action controls, "Escape dismisses when focus is inside" falls out of normal
  event bubbling — no focus trapping or document listeners, which would be unsafe during
  prerender. `stopPropagation` keeps a banner dismissal from also closing a dialog or sheet the
  banner happens to live inside. `onkeydown` is omitted from `HTMLAttributes` so a host cannot
  silently replace it, matching `side-nav`.
- The dismiss control is a real `<button type="button">` with an `aria-label` (`dismissLabel`) and
  an `@fractaldesign/icons` glyph (`luX`); inline `<svg>` is banned repo-wide and a clickable div
  fails the a11y rules. The icon itself stays decorative because the button carries the name.
- `role="region"` plus `aria-label={label}` (default "Announcement") gives assistive tech a named
  landmark to jump to. A literal `banner` landmark role is reserved for the site header, and
  `role="alert"` would make every strip load assertive — both rejected deliberately.
- Tone mapping: closed `Record<BannerTone, string>` maps in `banner-tokens.ts`, never a runtime
  string concat, so an unknown tone is a type error. Filled tones use `text-inverse`; `neutral`
  rides `bg-panel` + `text-primary` because it has no hue to invert against.
- Motion: `animate` adds `pop enter-fade open`. `.pop` is the hidden enter state and `.open` the
  settle target; because the node mounts straight into `.open`, the registered
  `@starting-style` rule plays the entrance on mount. `enter-fade` suits a full-width strip — no
  slide, just an opacity settle. Toggling class lists only; no inline styles anywhere.
- `sticky` adds `sticky z-sticky`. Fractalstyler has no bare top-offset utility (see gaps), so
  the host supplies `top` context — inside an app shell the header strip convention already pins at
  zero; a standalone sticky banner sticks once its container gives the offset. The classes are the
  honest registered vocabulary, not a fabricated `top-0`.
- `leading` is a shortcut slot for callers who do not want the glyph column at all (a timestamp, a
  tag); it renders in its own `row ycenter shrink-0` wrapper before `children`.
- `data-tone` / `data-size` / `data-shape` mirror the `alert` convention so hosts can theme per
  strip without touching the component.
- The parts are imported directly in the page, not through the `Banner` namespace object: the
  namespace only exists in `index.ts`, and a component template cannot see its own module's
  bindings, exactly as recorded in the `data-table` comments.

## context.ts

- The standard `createContext` triplet with a fully-populated `FALLBACK_CONTEXT`, copied in shape
  from `listbox`/`data-table`. Only four accessors (`tone`, `size`, `iconSize`, `titleText`) because
  those are the only things the parts read; dismiss state never leaves the root, so it cannot be
  read from a stale closure. Every accessor exists in the fallback, so a `Banner.Media` used outside
  a root (typo, story isolation) renders defaults instead of throwing `x is not a function`.

## BannerMedia.svelte

- Media is the glyph column. Precedence is `children` snippet → `icon` prop → tone-default glyph,
  which is why both override seams exist: `icon` swaps the symbol while keeping tone semantics,
  `children` replaces the whole column (avatar, mini badge).
- The tone→glyph table lives here rather than in `banner-tokens.ts` so the token module stays free
  of package imports. `neutral` and `info` share `luInfo`; danger uses `luOctagonAlert` to separate
  "stop, something is wrong" from warning's `luTriangleAlert`.
- `tone` here overrides only the glyph choice; it deliberately does not repaint the strip.
- The glyph size comes from the root's `size` through `iconSize()`, so density stays coherent
  without threading numbers through props.

## BannerContent.svelte

- A `box gap-xs grow min0` column: the strip is a `row`, and this is the part that must absorb
  width and wrap its text, hence `grow min0`. The title is a `<strong>` (not a heading element)
  because a banner sits inside a page whose heading hierarchy is its own; promoting every strip
  title would pollute the outline.
- Title size follows the root `size` via `titleText()`; body copy inherits the root foreground and
  base text size, so a single `size` knob moves the whole text column.

## BannerActions.svelte

- `row wrap ycenter gap-sm shrink-0`: actions travel as one block and wrap under the content on
  narrow strips instead of squeezing the text column. `shrink-0` pairs with the content's `grow`
  so text truncation never happens at the expense of the buttons.
- Buttons and links are the caller's; the part only provides layout. This is what lets the same
  part host a primary button, a quiet link, or nothing.

## banner-tokens.ts

- Closed `as const` unions with `Record`-keyed maps: `tone`, `size`, `shape` are banner-local
  vocabularies (`sm | md | lg`) rather than the shared `Size`/`Tone` classes, because a strip wants
  a density preset (pad + text + glyph together) and not a bare `h-*` height class. Defaults are
  exported constants so pages and tests import the same literals the components default to.

## FRACTALSTYLER GAPS hit by this family

- No top-offset utility for `position: sticky`: `.sticky` sets only `position`, and the only class
  pairing it with `top: 0` is `.app-header`, which also bakes in `height: var(--header-height)` and
  `padding-inline` — unusable for a wrapping announcement strip. `sticky` therefore ships as
  `sticky z-sticky` and the offset is host-provided.
- No tinted/soft tone surfaces (no `bg-info-soft` style token): tone identity on a strip is either a
  solid `bg-*` fill with `text-inverse` or plain `bg-panel` with `text-<tone>` accents. This family
  chose solid fills; a "soft banner" variant is blocked on a registry addition.
- No exit-motion pair: `.pop` animates on enter via `@starting-style`, but dismissing removes the
  node, so there is no registered way to play a leave transition without keeping the element mounted
  and invisible (which would hold layout space). Entrance only, for now.
- `text-secondary` reads poorly on solid tone fills, so the content body inherits the root
  foreground instead; only the `neutral` strip gets a muted body via caller-side classes.
