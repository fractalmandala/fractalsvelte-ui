# file-upload comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## Composition

`FileUpload` (alias `file-input`) is a three-part forms family: `Root` owns a bindable `File[]` plus one real hidden `<input type="file">` and publishes an internal context; `Dropzone` is the drag-and-click target; `Item` renders one accepted file as a row. The family is DOM-native by design — there is no Bits UI primitive for file inputs, so the only headless piece is the browser's own picker. The GPUI edition's `forms/FileUpload` carries paths instead of `File` objects; this edition keeps the web `File` contract (name, size, type).

## FileUploadRoot.svelte

- Hidden input: `type="file"` kept in the DOM with `sr-only`, so keyboard and screen-reader users can tab to and activate the native picker directly; `ref` points at it and `open()` in the context clicks it. The input's value is reset after every change so picking the same file again still fires.
- `accept`: forwarded to the native input (the OS greys out non-matching files) and re-checked in `ingest()` because drag-and-drop bypasses the picker filter. Matching covers `.ext` suffixes, exact MIME types and `type/*` wildcards.
- `multiple`: false keeps single-file semantics on drops too — the newest accepted file replaces the list.
- `maxFiles` / `maxFileSize`: enforced during ingest; each rejected file contributes one human-readable reason joined into a `role="alert"` line under the children.
- `onFilesChange`: fires after every accepted, replaced or removed change; the bindable `files` is the source of truth.

## FileUploadDropzone.svelte

- Activation: real `click` plus `Enter`/`Space` keydown on a `role="button"` region opens the picker, matching button semantics; `tabindex` is removed while disabled.
- Drag state: a counter (`depth`) instead of a boolean tracks nested `dragenter`/`dragleave` pairs so leaving a child element does not flicker the visual state; `data-dragging` marks the state and `border-strong bg-input` swap in over the resting `border-dashed bg-panel`.
- `ondragover` always calls `preventDefault()` — required for the browser to allow a drop at all — even while disabled, so the no-drop cursor still renders correctly.
- `children`: escape hatch replacing the default `luUpload` icon, `label` and `hint` block with custom content.

## FileUploadItem.svelte

- Row icon: `luImage` for `image/*` types, `luFileText` otherwise; the icons come from `@fractaldesign/icons`, never inline SVG.
- `file`: the row keys and removes by `File` identity, which is stable across the bindable array.
- `onRemove`: lets callers veto or side-effect removal; the default path deletes the file from the root's list and refocuses nothing because the input is hidden.
- Remove button: only rendered while the upload is enabled, labelled `Remove {name}` for screen readers.

## file-upload-utils.ts

- `matchesAccept`: shared by picker and drop paths; empty accept matches everything.
- `formatFileSize`: binary stepping B → KB → MB → GB → TB with one decimal below 10 units.
