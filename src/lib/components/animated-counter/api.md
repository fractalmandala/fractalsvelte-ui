# Animated Counter API

Hand-rolled: Bits UI ships no counter primitive. The tween runs on `requestAnimationFrame`, while the
accessible text is always the settled value, never a frame.

## AnimatedCounter.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Target number. Every change re-tweens from the painted frame to the new value. |
| `from` | `number` | `0` | Baseline the first run counts from, and the value held while `countOnEnter` waits. |
| `duration` | `number` | `700` | Tween length in ms; `0` or less snaps, and elapsed time scales nothing else. |
| `ease` | `linear \| easeIn \| easeOut \| easeInOut \| gentle` | `'easeOut'` | Easing curve applied to the progress fraction. |
| `direction` | `auto \| up \| down` | `'auto'` | Trend bias. `auto` compares against the previous value; `up`/`down` pin the indicator for metrics where lower is better. |
| `decimals` | `number` | `0` | Fraction digits, clamped to 0–12. |
| `format` | `plain \| grouped \| percent \| currency \| compact` | `'grouped'` | Number style. `percent` scales by 100 and appends `%`, `compact` collapses to k/M/B/T, `currency` prepends `currency`. |
| `separator` | `string` | `','` | Thousands separator; `''` disables grouping. |
| `currency` | `string` | `'$'` | Prefix used by the `currency` format. |
| `showSign` | `boolean` | `false` | Prepends `+` to positive values; negatives always carry `-`. |
| `suffix` | `string` | `''` | Appended after the formatted number, inside both the visible and the accessible text. |
| `label` | `string` | — | Small secondary caption rendered above the number. |
| `align` | `Align` | `'start'` | Cross-axis alignment of the column: `start \| center \| end`. |
| `countOnEnter` | `boolean` | `false` | Hold at `from` until the counter is scrolled into view, then run once. |
| `threshold` | `number` | `0.35` | Intersection ratio required before the enter run fires. |
| `once` | `boolean` | `true` | With `countOnEnter` off-set, false lets the counter re-run each time it re-enters. |
| `reducedMotion` | `snap \| animate` | `'snap'` | Under `prefers-reduced-motion: reduce`, `snap` jumps straight to the value; `animate` keeps the tween. |
| `enter` | `reveal \| plain` | `'reveal'` | Whether `AnimatedCounter.Digits` staggers characters in via `reveal` and `--i`. |
| `stagger` | `number` | `40` | Per-character delay in ms, written to `--stagger`; Fractalstyler scales it by `--motion-scale`. |
| `textSize` | `TextSize` | `'text-2xl'` | Default size inherited by `Value` and `Digits`. |
| `textColor` | `TextColor` | `'text-primary'` | Default ink inherited by `Value`. |
| `onStart` | `(value) => void` | — | Fires when a tween begins, with the value it is heading to. |
| `onUpdate` | `(displayed) => void` | — | Fires per animation frame with the interpolated number; use sparingly. |
| `onDone` | `(value) => void` | — | Fires once a tween settles on its target. |
| `onTrendChange` | `(trend, delta) => void` | — | Fires whenever the target changes, with the resolved trend and signed delta. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the wrapper, which is also the element the enter observer watches. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the wrapper, added last. |
| `children` | `Snippet<[AnimatedCounterState]>` | — | Custom layout; receives the settled text, trend, delta, running and armed flags. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## AnimatedCounter.Value

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `textSize` | `TextSize` | — | Overrides the size inherited from `Root`. |
| `textColor` | `TextColor` | — | Overrides the ink inherited from `Root`. |
| `weight` | `regular \| medium \| semibold \| bold` | `'semibold'` | Font weight, mapped to `weight-400` through `weight-700`. |
| `perChar` | `boolean` | `false` | Renders the animated number through `AnimatedCounter.Digits` so glyphs enter with a stagger. |
| `srLabel` | `string` | — | Prefix for the accessible text, e.g. `Active users: 12,480`. |
| `live` | `boolean` | `true` | Makes the hidden settled text a polite `role="status"` region so target changes are announced. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the value element. |
| `class` | `ClassValue` | `—` | Extra classes on the value element. |
| `children` | `Snippet<[AnimatedCounterValueState]>` | — | Visible content override, receiving the displayed and settled strings. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## AnimatedCounter.Digits

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | String to split; defaults to the live displayed value. |
| `enter` | `reveal \| plain` | — | Overrides the root's `enter` mode for this run of glyphs. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the digits container. |
| `class` | `ClassValue` | `—` | Extra classes on the container. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |

## AnimatedCounter.Trend

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `icon` | `boolean` | `true` | Shows the direction glyph from `@fractaldesign/icons`. |
| `iconSize` | `number` | `14` | Glyph size in px. |
| `showValue` | `boolean` | `true` | Shows the signed delta next to the glyph. |
| `zeroText` | `string` | `''` | Text used when the delta is zero; empty renders nothing. |
| `textSize` | `TextSize` | `'text-xs'` | Delta text size. |
| `ref` | `HTMLSpanElement \| null` | `null` | Bindable reference to the trend element. |
| `class` | `ClassValue` | `—` | Extra classes on the trend element. |
| `children` | `Snippet<[AnimatedCounterTrendState]>` | — | Content override, receiving the trend, the raw delta and the formatted delta. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<span>`. |
