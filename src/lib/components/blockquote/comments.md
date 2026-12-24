# Blockquote

A quotation with a left rule, an accent glyph and an attribution row. Ported from the GPUI `typography/Blockquote.svelte`.

- The GPUI source is one component with string props (`quote`, `author`, `citation`), an `icon`, an `accent`, a `border` and two snippets. It has no second element, so the namespace stays a single `Root` instead of inventing parts the source never had.
- GPUI could not emit `blockquote`, `p` or `cite`, so it approximated the semantics with boxes and text nodes. The DOM port emits the real elements: `<blockquote>` for the quotation, `<p>` for the lead text, and a `<footer>` with `<span>`/`<cite>` for the attribution, which is the WHATWG citation pattern and gives screen readers a source relationship GPUI had to describe in prose.
- GPUI's `border` axis named a full-border token (`border-strong`) for what is drawn as a left rule. The port keeps the prop name and values, and maps each onto the actual edge token: `bl`, `bl-sub`, `bl-str`, `bl-dash`, with `border-none` dropping the rule. `bl-dash` exists in the registry, so the dashed rung now renders dashed on the DOM too, which GPUI could not do.
- GPUI's `accent` values (`theme-color`, `theme-color-up`, `theme-color-down`) name CSS variables. The DOM prop names the ink classes instead: `theme`, `theme-up`, `theme-down`, resolving to `text-theme`, `text-theme-up`, `text-theme-down`.
- GPUI imported its quote glyph from the in-repo `keylinestroke` set. This library takes icons from `@fractaldesign/icons` (DECISIONS rule 4), so the default is `luQuote` from the lucide set and `icon={false}` removes the glyph. The wrapper span stays `aria-hidden` because the glyph is decoration, not content.
- The icon box is `shrink-0` and the text column is `grow wfull min0`, so long quotations wrap in the remaining measure instead of pushing the glyph out — the same three-way split the GPUI layout used.
- `text-primary` on the quotation body is carried over from the source. Surrounding surfaces can be re-inked through `class`.
- Margins are absent by design: the Fractalstyler base layer already zeroes `blockquote` margins and vertical rhythm comes from the parent `Stack` or `Container` gap. Inside `prose-content` the same element additionally picks up the themed rule recipe from that component class.

## BlockquoteRoot.svelte

- `quote`: Lead quotation text.
- `author`: Attribution name.
- `citation`: Source of the quotation, rendered as a `<cite>`.
- `icon`: Glyph from `@fractaldesign/icons`, or `false` for none. @default luQuote
- `accent`: Colour of the glyph. @default 'theme'
- `border`: Left rule weight, mapped to the edge tokens. @default 'border-strong'
- `textSize`: Base step inherited by the quote and the attribution. @default 'text-md'
- `ref`: Bindable reference to the `<blockquote>` element.
- `class`: Additional Fractalstyler classes merged last.
- `children`: Rich quoted content, beside or instead of `quote`.
- `authorSnippet`: Custom attribution row replacing the author and citation strings.
