# Text

Inline typography run with semantic ink, weight, mono and truncation. Ported from the GPUI `typography/Text.svelte`.

- GPUI drew every run as a `<text>` node, so its doc line called the component polymorphic without being able to be one. The DOM port makes it actually polymorphic through `as`, defaulting to `span` so a text run can sit inside a paragraph without breaking the markup.
- GPUI's `tone` vocabulary is preserved (`default`, `secondary`, `muted`, `themed`, `info`, `success`, `warning`, `danger`) and maps onto Fractalstyler ink classes. The canonical `Tone` union in `tokens.ts` is a status axis (`neutral | info | success | warning | danger`) and has no word for the secondary/muted/themed inks a text run needs, so it is not reused here; the values land on the same `text-*` tokens `TextColor` uses instead.
- `textColor` (the canonical `TextColor` union) is offered as the raw override, mirroring `Badge` and `Kbd`, which also carry both a semantic and an explicit colour prop. It replaces the tone class rather than being appended, because two unlayered `text-*` utilities on one element resolve by stylesheet order, not class order.
- `themed` resolves to `text-theme`, the accent ink. `text-theme-up` and `text-theme-down` exist too and can be reached through `class`.
- GPUI's `onclick` prop is not destructured: `TextRootProps` extends `HTMLAttributes<HTMLElement>` and spreads the rest, so `onclick` and every other native attribute and handler works and stays correctly typed.
- `truncate` adds `block` alongside `truncate`. The `.truncate` recipe is `overflow: hidden` plus an ellipsis, which a browser ignores on an inline box, so the display switch is what makes GPUI's ellipsis behave on the DOM.
- Line-height is the GPUI default `lh16`, overridable through `class` (`lh11`-`lh16` are all registry tokens).
- Weight, tone and size classes are produced inside the script (`TONES` lookup, ternaries) rather than as literal strings in the markup; every one of them (`text-primary`, `text-secondary`, `text-muted`, `text-theme`, `text-info`, `text-success`, `text-warning`, `text-danger`, `font-mono`, `block`, `truncate`, `lh16`, `weight-300`-`weight-800`) exists in the Fractalstyler registry.

## TextRoot.svelte

- `as`: Rendered element. @default 'span'
- `tone`: Semantic ink axis, preserved from the GPUI source. @default 'default'
- `textSize`: Font size step. @default 'text-md'
- `weight`: Optional weight rung, otherwise inherited.
- `mono`: Monospace font stack. @default false
- `truncate`: Single-line ellipsis, forcing block display. @default false
- `textColor`: Explicit colour class that wins over `tone`.
- `ref`: Bindable reference to the rendered element.
- `class`: Additional Fractalstyler classes merged last.
