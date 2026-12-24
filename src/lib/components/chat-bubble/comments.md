# Chat Bubble

`ChatBubble` is the message unit of a conversation surface. The DOM edition ports
`fractalsvelte-ui-gpui/src/lib/components/blocks/ChatBubble.svelte` into a compound family:
`Root` owns the row and the shared look, `Avatar` / `Name` / `Body` / `Meta` / `Actions` are the
style parts read from the family context.

## Shape of the markup

`ChatBubble.Root` renders a `.row.wfull.ytop.gap-sm` with two flex zones. The bubble column
(`.box.xleft` or `.box.xright`, capped by the `measure` rung) holds the parts the author writes
inside `children`; the avatar zone is rendered by the root itself, from the `avatar` snippet prop,
because Fractalstyler has no `order` utility and a part cannot jump across its siblings. Placing
the avatar before or after the column is therefore the root's job, not the author's — the
`ChatBubble.Avatar` part simply renders the avatar itself, so it can also be used inside the
snippet with no side effects.

`ChatBubble.Name`, `ChatBubble.Body` and `ChatBubble.Meta` all read `side()` from the context and
align themselves to the correct end, so a thread needs no per-part `side` bookkeeping.

## Surfaces

`chatSurfaceClass()` in `chat-bubble-tokens.ts` maps the six `surface` rungs onto real
Fractalstyler classes: `panel` to `.bg-panel`, `button` to `.bg-button`, `surface` to
`.bg-surface.border-subtle`, `theme` to `.bg-theme.text-inverse`, `outlined` to
`.bg-surface.outlined` and `glass` to `.glass`. The ink travels with the fill, so an own-side
bubble on the theme fill inverts automatically instead of needing a `textColor` override.

## Status ladder

`ChatBubble.Meta` renders `<time class="tabular-nums">` for the timestamp plus a 12px glyph from
`CHAT_STATUS_ICON`: `.luClock` for sending, `.luCheck` for sent, `.luCheckCheck` for both delivered
and read. Delivered and read share a glyph, exactly as the GPUI block did, and are separated by
ink: `read` paints `.text-theme`, the others keep the meta row's `textColor`. The state name is
written as `.sr-only` text so assistive tech hears "Delivered" rather than seeing a tick, and the
raw value is mirrored on `data-status` for consumers who want their own styling hook.

## Keyboard and accessibility contract

The bubble is presentational, so it carries no role: a conversation list should be
`<ol role="log" aria-live="polite">` with one `<li>` per `ChatBubble.Root`, which keeps new
messages announced without the bubbles themselves fighting over the live region. `ChatBubble.Root`
is a plain `<div>`, so it takes no focus; anything interactive belongs in `ChatBubble.Actions`,
whose `role="group"` label ("Message actions") names the cluster for screen-reader users. Buttons
authored into that group keep their native tab order — the family deliberately installs no roving
focus, because the actions belong to the message and not to a composite widget.

## FRACTALSTYLER GAPS

- **No per-corner radius token.** A speech tail is one flat or notched corner against three round
  ones, but `.rect`, `.mincurved`, `.modern`, `.curved` and `.radius-*` all set `border-radius` on
  the whole box. `tail` is the honest stand-in: it drops the body to `.rect`, a plain corner, and
  the `demo="tail"` stage shows it beside the rounded default. The proper fix is a per-corner
  radius rung (for example `.rect-bl`) owned by Fractalstyler, not a class here.
- **No flush pin offsets.** `.pin-bl` and `.pin-br` inset by `--space-sm` rather than zero, so a
  rotated `.square` diamond cannot be parked on the bubble corner as a pseudo-tail; it would float
  inside the surface. The tail is therefore expressed by the corner treatment alone.
- **No group-hover reveal.** `ChatBubble.Actions` is always visible because the registry has no
  `.row:hover .actions` opacity utility, and a stylesheet is forbidden by DECISIONS 1. Consumers
  who want the messaging-app reveal pass their own visibility state to the actions snippet.
