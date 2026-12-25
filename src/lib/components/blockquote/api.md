# Blockquote API

## Blockquote.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `quote` | `string` | `—` | Short quotation rendered as the lead paragraph. Use `children` for richer content. |
| `author` | `string` | `—` | Who is speaking, drawn in the attribution row. |
| `citation` | `string` | `—` | Where the quote came from, drawn as a `<cite>` after the author. |
| `icon` | `IconData \| false` | `luQuote` | Glyph in the accent colour, or `false` to drop it entirely. |
| `accent` | `theme \| theme-up \| theme-down` | `theme` | Colour of the quote glyph. |
| `border` | `border \| border-subtle \| border-strong \| border-dashed \| border-none` | `border-strong` | Weight of the rule down the left edge. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Base font step the quotation and attribution inherit. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<blockquote>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Quoted content, rendered below the `quote` paragraph. |
| `authorSnippet` | `Snippet` | `—` | Custom attribution row; replaces the `author` and `citation` strings. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<blockquote>`. |
