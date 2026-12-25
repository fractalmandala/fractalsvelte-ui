# InlineEdit API

## InlineEdit.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable saved text; the display shows it, a commit writes it, a rejected save rolls it back. |
| `editing` | `true \| false` | `false` | Bindable edit-mode flag, so a caller can open the field from their own button. |
| `label` | `string` | `required` | Accessible name of the edited value; used for the display's `aria-label` and the live announcements. |
| `placeholder` | `string` | `''` | Placeholder shown inside the field while the draft is empty. |
| `onSave` | `(next: string) => void \| Promise<unknown>` | `—` | Persists the draft. Returning a promise drives the pending state; rejecting it rolls the value back. |
| `validate` | `(next: string) => string \| null \| undefined` | `—` | Returns a message when the draft cannot be saved; the field stays open and keeps focus. |
| `multiline` | `true \| false` | `false` | Edits through `Textarea.Root` instead of `Input.Root`, and keeps inner line breaks. |
| `editable` | `true \| false` | `true` | Renders the display as a real `<button>`; when false the display is inert text. |
| `blur` | `commit \| cancel \| ignore` | `commit` | What leaving the field does: save the draft, discard it, or stay open. |
| `disabled` | `true \| false` | `false` | Blocks entering edit mode at all. |
| `onValueChange` | `(next: string) => void` | `—` | Called with the new value on commit and again on rollback. |
| `onEditingChange` | `(editing: boolean) => void` | `—` | Called whenever edit mode opens or closes. |
| `onPhaseChange` | `(phase: InlineEditPhase) => void` | `—` | Called on every `idle`, `pending`, `saved` or `failed` transition. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the wrapper element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | The parts: `Display`, `Field`, `Actions`, `Message`. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## InlineEdit.Display

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `title \| body` | `title` | Text rung of the read-only face: `title` is `text-bs weight-600 lh12`, `body` is `text-md weight-400 lh14`. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | variant preset | Explicit size override replacing the `variant` rung. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Colour of the text, except when the value is empty. |
| `emptyText` | `string` | `Nothing set` | Shown, dotted underlined and muted, while the value is an empty string. |
| `hint` | `true \| false` | `true` | Trailing pencil glyph signalling that the text can be clicked. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding of the clickable face. |
| `onclick` | `EventHandler` | `—` | Extra click handler run before edit mode opens. |
| `onkeydown` | `EventHandler` | `—` | Extra key handler run before `F2` opens edit mode. |
| `ref` | `HTMLButtonElement \| null` | `null` | Bindable reference to the display button. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom face content replacing the plain text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<button>` or `<span>`. |

## InlineEdit.Field

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Height rung of the single-line field frame. |
| `rows` | `number` | `4` | Visible rows of the multiline field. |
| `shape` | `rect \| mincurved \| modern \| curved` | `mincurved` | Corner preset of the field frame. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `—` | Surface override passed to the underlying field. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font step inside the field. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Draft text colour. |
| `maxLength` | `number` | `—` | Native `maxlength` cap on the draft. |
| `fieldClass` | `ClassValue` | `—` | Extra classes on the field frame around the control. |
| `oninput` | `EventHandler` | `—` | Extra handler run before the draft is written to the root. |
| `onkeydown` | `EventHandler` | `—` | Extra handler run before Enter, Shift+Enter and Escape are interpreted. |
| `onblur` | `EventHandler` | `—` | Extra handler run before the root's blur behaviour. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the live `<input>` or `<textarea>`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the control. |

## InlineEdit.Actions

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `saveLabel` | `string` | `Save` | Caption of the commit button. |
| `cancelLabel` | `string` | `Cancel` | Caption of the discard button. |
| `pendingLabel` | `string` | `Saving` | Caption while a promise-returning `onSave` is in flight. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-sm` | `data-size` rung of both buttons. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `modern` | `data-shape` preset of both buttons. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | `data-text-size` step of both buttons. |
| `gap` | `gap-xs \| gap-sm \| gap-md \| gap-bs \| gap-lg \| gap-xl \| gap-2xl \| gap-3xl` | `gap-sm` | Space between the two buttons. |
| `pad` | `pad-none \| pad-xs \| pad-sm \| pad-md \| pad-bs \| pad-lg \| pad-xl \| pad-2xl` | `pad-xs` | Inner padding of each button. |
| `icon` | `true \| false` | `true` | Leading glyph per button; the save glyph becomes a spinner while pending. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the actions row. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## InlineEdit.Message

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `—` | Overrides the derived phase or validation copy entirely. |
| `icon` | `true \| false` | `true` | Leading glyph: alert, spinner or check depending on the phase. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font step of the message row. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the message element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Custom message body replacing the derived text. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
