# Notification Center — design notes

## Why this shape

Bits UI ships no notification primitive, so the feed is hand-rolled — but the *popup* is not. The
overlay layer is the hardest part of any notification centre (positioning, outside-click, focus
return, Escape, scroll-into-view, portalling), and this repo already solved it once inside
`src/lib/components/popover/`. Every part of this family therefore delegates to our own `Popover`
wrapper rather than to Bits directly, exactly the way `dropdown-menu/` wraps Bits: `Root` →
`Popover.Root`, `Trigger` → `Popover.Trigger`, `Portal` → `Popover.Portal`, `Panel` →
`Popover.Content`, and the header dismiss button → `Popover.Close`. Nothing here reimplements a
popup, and per `DECISIONS.md` the content is never given the raw `.floating` class — `Popover.Content`
already owns the surface.

What is genuinely ours is the *state model*: read/unread overrides, dismissal, grouping, filter, and
a roving-tabindex list. That lives in `NotificationCenterRoot.svelte` and is shared through context.

## State and read semantics

The host owns the feed (`notifications`); the family owns the *delta*. Read toggles accumulate in a
`readOverrides` map and dismissals in a `dismissed` array, both keyed by `entry.id`, so a host that
re-renders with a fresh array still sees its overrides applied and never fights the component.
`entries` is the merged feed, `visible` is `entries` after the filter, and every count derives from
`entries` rather than `visible` — otherwise marking the last unread item read in the unread filter
would make the badge read zero while the "Mark all read" button vanished mid-click.

`markAllRead` and `clearRead` fire `onReadChange` / `onDismiss` once per affected entry instead of
one batched call, so a host syncing to a server does not need a second code path.

## Markup shape

```
span[data-slot=notification-center]      row min0
└─ button (Popover.Trigger)              icon + badge|dot
   └─ portal
      └─ Popover.Content                 surface + scroll cap
         ├─ div header                   h2 + unread badge + close
         ├─ p[role=status]               live summary
         ├─ div[role=group]              All / Unread, aria-pressed
         ├─ div body                     children → NotificationCenter.List
         └─ div footer (read > 0)        read count + Clear read
            └─ ul[role=list]
               ├─ li[role=presentation]  group heading
               └─ li[role=listitem]      actor + button(title, body, time) + action row
```

`Popover.Trigger` renders a real `<button>`, so the trigger is focusable and Space/Enter-activatable
for free. Groups are `<li role="presentation">` so a heading never becomes a list item screen
readers must count. The expanded action row is a sibling of the item button, never nested inside it —
a `<button>` cannot contain another interactive element.

## Keyboard contract

`NotificationCenter.List` owns a roving tabindex across the item buttons: exactly one item carries
`tabindex="0"` (`activeId`, falling back to the first visible entry) and the rest carry
`tabindex="-1"`, so one Tab reaches the list and one Tab leaves it. Focus follows the movement
(`preventScroll: true`, then `scrollIntoView({ block: 'nearest' })`) because the panel body is
height-capped and a moving highlight must stay on screen.

| Key | Behaviour |
| --- | --- |
| `Tab` / `Shift+Tab` | Natural: roving stop in, stop out. Focus return to the trigger is handled by the popover layer. |
| `ArrowDown` | Next visible entry, clamped at the last. `preventDefault` so the page does not scroll. |
| `ArrowUp` | Previous visible entry, clamped at the first. |
| `Home` / `End` | First / last visible entry. |
| `Enter` / `Space` | Native button activation → expands the entry and fires `onSelect`. |
| `m` / `M` | Toggle the focused entry read/unread. |
| `Backspace` / `Delete` | Dismiss the focused entry, then focus the entry that took its slot (next, else previous). |
| `Escape` | `stopPropagation` then close the panel; if an entry is expanded the first Escape closes the panel, matching the Bits outside-click path. |

Dismissing and marking read both re-seat `activeId` on the successor *before* the DOM mutates, so the
roving stop never points at a removed node and Tab does not fall back to the browser chrome.

`aria-expanded` on the item button states the disclosure, and each button's accessible name is
"Title, unread" when relevant — the unread dot is `aria-hidden`, so the state is announced once,
through the name, not twice. The header summary line is `role="status"` + `aria-live="polite"`, so a
notification arriving while the panel is open is announced without stealing focus.

The unread affordance on the trigger is `aria-hidden` and folded into the trigger's `aria-label`
("Inbox, 3 unread") instead of being a live region of its own — a live badge plus a live summary would
announce the same arrival twice.

## Visual vocabulary

`badge round`, `dot`, `bg-theme text-inverse`, `mincurved`, `state-hover`, `focus-ring`, `truncate`,
`tabular-nums`, `bt-sub`, `bb-dash`, `ls-wide-lg`, `tt-u`, `scroll-y scroll-thin`,
`overflow-hidden`, `link`, `bg-panel`, `bg-button`, `text-*` — every token is in
`packages/fractalstyler/registry.json`.

## Gaps

- **FRACTALSTYLER GAP** — there is no per-corner radius utility, so an expanded entry cannot grow a
  connector notch toward its action row; the action row is indented with `pl-2xl` instead of being
  visually stitched to its parent.
- **FRACTALSTYLER GAP** — no skeleton/shimmer primitive exists in the registry, so a feed that is
  still loading has no honest pending state; the family renders the empty state instead. Hosts wanting
  a loading skeleton must pass a placeholder feed and disable `filters`/`markAll`.
- **FRACTALSTYLER GAP** — `.badge` sizes to content but there is no single-digit min-width utility, so
  the unread badge is visually narrower at 1 than at 9. `round` plus `text-xs` is the closest
  available compromise.

## Deliberate omissions

No toast stack, no per-entry timestamp formatting (the host sends `time` display text and `datetime`
for machines), and no undo affordance for `Dismiss` — dismissal is an override list keyed by id, so a
host that wants undo can rebuild from its own array and drop the id back in.
