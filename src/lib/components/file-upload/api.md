# File Upload API

## FileUpload.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `files` | `File[]` | `[]` | Bindable accepted file list; dropzone and items read and mutate this through context. |
| `name` | `string` | `—` | `name` attribute for the hidden native file input, for plain form posts. |
| `accept` | `comma-separated selectors, e.g. image/*,.pdf` | `""` | Filters picker and drops by extension, exact MIME or `type/*` wildcard. |
| `multiple` | `true \| false` | `false` | Allows many files; false keeps only the newest accepted file. |
| `maxFiles` | `number` | `—` | Optional cap on the accepted list; over-cap files are rejected with a reason. |
| `maxFileSize` | `number (bytes per file)` | `—` | Optional per-file size limit; larger files are rejected with a reason. |
| `disabled` | `true \| false` | `false` | Blocks the picker, drops and item removal for the whole upload. |
| `inputLabel` | `string` | `Upload file(s)` | Accessible name for the hidden file input. |
| `onFilesChange` | `(files: File[]) => void` | `—` | Called after every accepted, replaced or removed file list. |
| `ref` | `HTMLInputElement \| null` | `null` | Bindable reference to the hidden native `<input type="file">`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the wrapper. |
| `children` | `Snippet` | `—` | Dropzone, items and any other upload content. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## FileUpload.Dropzone

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Drop files here or click to browse` | Main call-to-action text inside the dashed zone. |
| `hint` | `string` | `—` | Optional smaller helper line under the label, e.g. accepted formats. |
| `textSize` | `text-xs \| text-sm \| text-md \| text-bs \| text-lg \| text-xl \| text-2xl \| text-3xl` | `—` | Font size step of the dropzone label block. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the dropzone element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the dropzone. |
| `children` | `Snippet` | `—` | Custom content replacing the default icon, label and hint. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |

## FileUpload.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `file` | `File` | `—` | Required file to display as one row: name, formatted size and remove control. |
| `showSize` | `true \| false` | `true` | Toggles the formatted byte-size readout at the end of the row. |
| `onRemove` | `(file: File) => void` | `—` | Custom removal callback; defaults to deleting the file from the root list. |
| `ref` | `HTMLDivElement \| null` | `null` | Bindable reference to the item row element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last on the row. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the rendered `<div>`. |
