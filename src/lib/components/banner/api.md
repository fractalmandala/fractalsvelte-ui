# Banner API

Full-width page-level and section-level announcement strip. `Banner.Root` owns tone, size, shape,
stickiness and the dismiss state; `Media`, `Content` and `Actions` are the regions inside the strip.
Distinct from `Alert` (an inline message block) and `Toast` (a transient floating notification).

## Banner.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `neutral \| info \| success \| warning \| danger` | `'info'` | Semantic colour pair for the strip: a filled `bg-*` surface plus a readable foreground, from `BANNER_TONE_SURFACE_CLASSES` and `BANNER_TONE_FOREGROUND_CLASSES`. |
| `size` | `sm \| md \| lg` | `'md'` | Density preset; picks the `pad-*`, base `text-*`, title `text-*` and glyph pixel size from `BANNER_SIZE_SPECS`. |
| `shape` | `rect \| mincurved \| modern \| curved` | `'modern'` | Corner treatment applied as the matching Fractalstyler shape class; `rect` keeps the strip square-edged. |
| `sticky` | `boolean` | `false` | Adds `sticky z-sticky` so the strip pins to the top of its scroll container (see comments for the offset caveat). |
| `dismissible` | `boolean` | `false` | Renders a built-in close `<button>` at the end of the strip and lets Escape dismiss while focus is inside. |
| `open` | `boolean` | `true` | Bindable visibility. When false nothing renders; set false via the close button, Escape or the host. |
| `onOpenChange` | `(open) => void` | — | Fires after every write to `open`, including the dismiss and the Escape key. |
| `dismissLabel` | `string` | `'Dismiss banner'` | Accessible name of the built-in dismiss button. |
| `label` | `string` | `'Announcement'` | Accessible name of the region: `role="region"` plus `aria-label` on the strip. |
| `animate` | `boolean` | `true` | Adds `pop enter-fade open` so mounting the strip plays the registered entrance; off renders it instantly. |
| `leading` | `Snippet` | — | Slot rendered before `children`, replacing `Banner.Media` for callers who want a bare leading element. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the strip div. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the strip, added last. |
| `children` | `Snippet` | — | Strip body, normally `Banner.Media` + `Banner.Content` + `Banner.Actions`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Banner.Media

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconData` | — | Custom glyph from `@fractaldesign/icons`; overrides the tone-mapped default glyph. |
| `tone` | `BannerTone` | — | Tone override; by default the glyph follows the root's tone (info/neutral → `luInfo`, success → `luCircleCheck`, warning → `luTriangleAlert`, danger → `luOctagonAlert`). |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the media wrapper div. |
| `class` | `ClassValue` | `—` | Extra classes on the wrapper, added last. |
| `children` | `Snippet` | — | Render override replacing the glyph entirely (avatar, badge, custom element). |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Banner.Content

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Bold heading rendered as a `<strong>` sized by the root's `size`; omit for a single-line strip. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the content column. |
| `class` | `ClassValue` | `—` | Extra classes on the column, added last. |
| `children` | `Snippet` | — | Body copy below the title, typically a `<p>`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Banner.Actions

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the actions row. |
| `class` | `ClassValue` | `—` | Extra classes on the row, added last. |
| `children` | `Snippet` | — | Buttons and links for the strip; the row wraps and shrinks as a block on narrow widths. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
