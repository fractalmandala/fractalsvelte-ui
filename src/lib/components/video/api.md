# Video API

## Video.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `src` | `string \| undefined` | `—` | Video source URL passed straight to the native `<video>` element. |
| `poster` | `string \| undefined` | `—` | Poster image shown before playback starts. |
| `title` | `string \| undefined` | `—` | Optional heading rendered above the frame; also used as the video `aria-label`. |
| `caption` | `string \| undefined` | `—` | Optional muted description rendered below the frame. |
| `captions` | `string \| undefined` | `—` | WebVTT URL rendered as a `<track kind="captions" default>` child of the video. |
| `ratio` | `1-1 \| 16-9 \| 9-16 \| 4-3 \| 3-4 \| 3-2 \| 2-3` | `16-9` | Aspect-ratio frame applied via the matching `frame-*` class. |
| `fit` | `cover \| contain \| fill \| scale-down` | `contain` | Object-fit mode, mapped to the `fit-*` utilities. |
| `autoplay` | `boolean` | `false` | Native autoplay attribute on the video element. |
| `muted` | `boolean` | `false` | Bindable muted state kept in sync with the video element. |
| `loop` | `boolean` | `false` | Native loop attribute. |
| `preload` | `auto \| metadata \| none` | `metadata` | Native preload hint. |
| `playsinline` | `boolean` | `true` | iOS inline playback flag. |
| `controls` | `boolean` | `false` | Show the browser's native controls instead of the overlay. |
| `overlay` | `boolean` | `true` | Render the built-in `Video.Controls` overlay when no `children` snippet is given. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius emitted as `data-shape` on the frame. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-full` | Card width step; `width-full` resolves to `wfull`. |
| `onPlay` | `() => void` | `—` | Called when playback starts. |
| `onPause` | `() => void` | `—` | Called when playback pauses. |
| `onEnded` | `() => void` | `—` | Called when playback reaches the end. |
| `onTimeUpdate` | `(seconds: number) => void` | `—` | Called on each timeupdate tick with the current seconds. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the outer card div. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes on the card wrapper. |
| `children` | `Snippet \| undefined` | `—` | Custom overlay content replacing the default `Video.Controls`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Video.Controls

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Spacing between the play, time, seek, and mute controls. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the controls wrapper. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet \| undefined` | `—` | Custom control row; when omitted renders play, time, seek bar, and mute. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Video.PlayButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Icon-button height step; also picks the glyph size. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius emitted as `data-shape`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font-size step emitted as `data-text-size`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-white` | Glyph colour override. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the button. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ playing }]> \| undefined` | `—` | Custom glyph receiving the current playing state. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## Video.MuteButton

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Icon-button height step; also picks the glyph size. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `round` | Corner radius emitted as `data-shape`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font-size step emitted as `data-text-size`. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-white` | Glyph colour override. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the button. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[{ muted }]> \| undefined` | `—` | Custom glyph receiving the current muted state. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## Video.SeekBar

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-xs` | Track height step. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Fill colour override; defaults to `bg-theme`. |
| `step` | `number` | `0.02` | Fraction the arrow keys move the playhead per press. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the slider container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## Video.Time

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `layout` | `both \| elapsed \| remaining \| total` | `both` | Which timestamp(s) to render. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size of the clock readout. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the readout. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
