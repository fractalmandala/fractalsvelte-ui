# Tag Input API

## TagInput.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | `[]` | Bindable tag list; tags render in this order before the draft input. |
| `placeholder` | `string` | `Add a tag` | Draft input placeholder, shown only while the tag list is empty. |
| `disabled` | `true \| false` | `false` | Blocks typing, adding and removing; dims the field frame. |
| `max` | `number` | `—` | Optional upper bound on the tag count; over-limit adds are refused. |
| `allowDuplicates` | `true \| false` | `false` | When false, a case-insensitive duplicate picks the existing tag instead. |
| `tone` | `neutral \| info \| success \| warning \| danger` | `—` | Semantic fill applied to every tag chip via `data-tone`. |
| `size` | `h-xs \| h-sm \| h-md \| h-bs \| h-lg \| h-xl \| h-2xl \| h-3xl` | `h-lg` | Minimum height rung of the field frame; the frame grows with wrapped rows. |
| `shape` | `rect \| mincurved \| modern \| curved \| round` | `mincurved` | Corner radius of the field frame and of the tag chips. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `—` | Optional Fractalstyler surface class on the field frame. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-sm` | Font size step of the draft input text. |
| `textColor` | `text-primary \| text-secondary \| text-muted \| text-inverse \| text-white \| text-black \| text-neutral \| text-info \| text-success \| text-warning \| text-danger` | `text-primary` | Ink class for the draft input text. |
| `tagTextSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `text-xs` | Font size step inside the tag chips, passed as `data-text-size`. |
| `invalid` | `true \| false` | `false` | Marks the field and input invalid (`is-invalid` plus `aria-invalid`). |
| `fieldClass` | `ClassValue` | `—` | Extra Fractalstyler classes for the field frame, merged before `class`. |
| `tagClass` | `ClassValue` | `—` | Extra Fractalstyler classes merged last on every tag chip. |
| `onkeydown` | `(event) => void` | `—` | Caller handler run before the built-in tag keymap; `preventDefault` opts out. |
| `onpaste` | `(event) => void` | `—` | Caller handler run before comma/newline paste splitting. |
| `onblur` | `(event) => void` | `—` | Caller handler run before blur commits the draft and clears selection. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the inner draft input. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the field frame. |
| `name` | `string` | `—` | Forwarded to the draft input; carries only the uncommitted draft on submit. |
| `id` | `string` | `—` | Forwarded to the draft input for external labels. |
| `aria-label` | `string` | `—` | Accessible name for the draft input when no visible label is wired. |
| `autocomplete` | `on \| off \| ...` | `—` | Forwarded to the draft input; `off` is recommended for tag lists. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<input>`. |
