# ShortcutRecorder API

## ShortcutRecorder.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable canonical chord, for example `mod+shift+k`; empty string means unbound. |
| `detail` | `ShortcutChord \| null` | `null` | Bindable structured chord: ids, modifiers, main key, platform and display labels. |
| `recording` | `true \| false` | `false` | Bindable capture state driven by click, Escape, blur or a committed chord. |
| `platform` | `auto \| mac \| other` | `auto` | Glyph set; `auto` detects macOS versus Windows and Linux at mount. |
| `requireModifier` | `true \| false` | `true` | Rejects a bare key so only modifier chords commit. |
| `reserved` | `string[]` | `[]` | Canonical chords that are refused with a danger hint instead of committed. |
| `helper` | `string` | `''` | Standing help text under the field, replaced by status messages while recording. |
| `placeholder` | `string` | `No shortcut` | Text shown inside the recorder while nothing is bound. |
| `recordingText` | `string` | `Press a key combination` | Text shown while capturing and no chord exists yet. |
| `label` | `string` | `Keyboard shortcut` | Accessible name given to the rendered trigger. |
| `disabled` | `true \| false` | `false` | Blocks recording, clearing and committing. |
| `showTrigger` | `true \| false` | `true` | Renders `ShortcutRecorder.Trigger` inside the field frame. |
| `showHint` | `true \| false` | `true` | Renders `ShortcutRecorder.Hint` under the field frame. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height rung of the bordered field frame. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the field frame. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between the trigger and any in-field parts. |
| `onValueChange` | `(value: string, detail: ShortcutChord \| null) => void` | `—` | Called whenever a chord is committed or cleared by the recorder. |
| `onRecordingChange` | `(recording: boolean) => void` | `—` | Called when capture starts or stops. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the outer wrapper. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | In-frame parts such as `ShortcutRecorder.Clear`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ShortcutRecorder.Trigger

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | derived from the chord | Accessible name of the record button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-bs` | Height rung of the button inside the frame. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius of the button. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `vacant` | Surface treatment of the button. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size of the placeholder and recording text. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Ink of the button content. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between glyph, caps and text. |
| `iconSize` | `number` | `14` | Pixel size of the leading keyboard glyph. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the `<button>`. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Called before capture toggles; `preventDefault()` cancels it. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[recording: boolean]>` | `—` | Custom button body for the idle and recording states. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## ShortcutRecorder.Chord

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | recorder's chord | Canonical chord to render; omit to follow the bound recorder. |
| `platform` | `auto \| mac \| other` | `auto` | Glyph set for the caps; `auto` uses the recorder platform. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | Height rung of each keycap. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius of each keycap. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `paneled` | Surface treatment of each keycap. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size inside the keycaps. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-secondary` | Ink of the keycap labels. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-xs` | Space between the keycaps. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the caps row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[labels: string[]]>` | `—` | Custom rendering given the resolved cap labels. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## ShortcutRecorder.Clear

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Clear shortcut` | Accessible name of the clear button. |
| `variant` | `primary \| secondary \| themed \| outline \| ghost \| link \| info \| success \| warning \| danger \| neutral` | `ghost` | Fill and border style of the button. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height step; inherited from the frame rhythm by default. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | Corner radius of the button. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Status colour overriding `variant` when set. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `px-md` | Inner padding; omitted when `iconOnly` is set. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between icon and label. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-md` | Font size of the label. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Explicit label colour override. |
| `iconOnly` | `true \| false` | `true` | Square eraser button without a text label. |
| `iconSize` | `number` | `14` | Pixel size of the eraser glyph. |
| `disabled` | `true \| false` | `false` | Blocks clearing in addition to the recorder's own state. |
| `type` | `button \| submit \| reset` | `button` | Native HTML button type attribute. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the clear `<button>`. |
| `onclick` | `(event: MouseEvent) => void` | `—` | Called before clearing; `preventDefault()` cancels it. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom button content replacing the eraser glyph. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>`. |

## ShortcutRecorder.Hint

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `muted \| info \| danger` | recorder status | Colour of the message; follows the recorder unless set. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size of the message line. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `—` | Overrides the tone colour. |
| `live` | `true \| false` | `true` | Keeps the line as an `aria-live` region so captures are announced. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the hint element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet<[message: string, tone: ShortcutHintTone]>` | `—` | Custom message rendering. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
