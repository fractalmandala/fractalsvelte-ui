# Icon

A thin DOM wrapper around `@fractaldesign/icons`: it adds the token-driven box, the semantic tone
and the accessible-name contract, and nothing else. Reference shape is the GPUI edition
`fractalsvelte-ui-gpui/src/lib/components/core/Icon.svelte`.

## Why a wrapper at all

The library never emits `<svg>` of its own (a gate rule), and DECISIONS rule 4 keeps icon data on the
npm package. The package's own `Icon.svelte` already renders the glyph and owns the accessibility
mechanics — `role="img"`, an in-glyph `<title>` wired through `aria-labelledby`, and `aria-hidden`
when the glyph is decorative — so this wrapper does not re-implement any of that. What it adds is the
part the package cannot know about: Fractalstyler size steps, tone colours, and a stroke weight axis.
The wrapper is a `<span>`, so `ref` is a real element and `class` composes with sibling content.

## Sizing without geometry

The GPUI edition computed a pixel number per size token and wrote it to `style="width: …"`. In the DOM
that is both forbidden and unnecessary: `size` contributes the `h-*` height utility plus `.square`
(`aspect-ratio: 1`), and the glyph is asked for `size="100%"`, so the token owns the box and the svg
fills it. No inline style, no `--size` attachment, no duplicated token values in TypeScript.
`size="inherit"` drops both classes and asks for `1em` instead, which is the package's own default and
the right answer for a glyph inside running text; pair it with `textSize` to move it.

## Tone

`tone` reuses `TONE_TEXT_CLASS` from `src/lib/internal/tone-classes.ts`, the same map the rest of the
library uses, because pack glyphs are painted with `currentColor`. Leaving `tone` unset is meaningful:
the glyph then inherits whatever colour its container has, which is what you want inside a button or a
`text-muted` caption.

## Weight, and why it patches the glyph data

GPUI's `Icon` merged a `strokeWidth` prop into the nodes *while serializing* them, which the DOM wrapper
cannot do. A `stroke-width` attribute on the svg root also does not work: stroke packs wrap their paths
in their own group (`<g stroke="currentColor" stroke-width="2" …>`), and an attribute on the group beats
an inherited one. Since presentation attributes lose to any CSS declaration, a class would be the clean
route — but the vocabulary has no stroke-width utilities (recorded below). So `weight` rewrites
`stroke-width=…` inside the `IconData.body` string and hands the patched record to the package. It is a
single memoized `$derived`, it never touches the caller's imported constant, and it is a no-op that
returns the original record for glyphs with no stroke attributes.

For fill packs (`phosphorfill`, `heroiconsfill`, `keylinefill`, `remixfill`, `iconoirfill`, …) weight is
not expressible at all: those families ship weight as *separate packs* (`phosphor` / `phosphorlight` /
`phosphorfill`). Pick the pack module instead, which is also what keeps the bundle tree-shaken.

## Label and decoration

`label` forwards to the package's `title`, and `decorative` forwards untouched. When `decorative` is
unset the package applies its own default (`!title`), so an unlabelled glyph is hidden from assistive
technology rather than announced as an unnamed image. The wrapper deliberately does *not* set
`aria-label` on the span: a name on both the wrapper and the glyph gets read twice.

## Motion

`motion` is `.anim-spin` / `.anim-pulse`, the two utilities meant for a bounded indicator. It is a
continuous animation, so it belongs on a control that is actually busy; for entrance motion use
`.pop`/`.enter-*` through `class` instead.

## Gaps

- No stroke-width utility classes in Fractalstyler (something like `.stroke-thin` / `.stroke-bold`),
  which would let `weight` be a class rather than a string patch on the glyph body.
- No `@fractaldesign/icons` re-export of glyph data: consumers import packs directly
  (`@fractaldesign/icons/lucide`), which is intended for tree-shaking; only the `IconData`, `IconSize`
  and `AnimationTrigger` types are re-exported here.
