# File Upload demos

Every entry is one `PreviewStage` on `/components/file-upload`, tagged `demo="<id>"`.

- `basic` — single-file picker with dropzone, item row and live count.

```svelte
<script>
	import { FileUpload } from '@fractaldesign/fractalsvelte-ui/file-upload';

	let files = $state([]);
</script>

<FileUpload.Root bind:files inputLabel="Upload cover image">
	<FileUpload.Dropzone label="Drop an image or click to browse" hint="One file at a time" />
	{#each files as file (file.name)}
		<FileUpload.Item {file} />
	{/each}
</FileUpload.Root>
```

- `multi-accept` — `multiple` with `accept="image/*,.pdf"` filtering drops and picks.

```svelte
<script>
	import { FileUpload } from '@fractaldesign/fractalsvelte-ui/file-upload';

	let files = $state([]);
</script>

<FileUpload.Root bind:files multiple accept="image/*,.pdf">
	<FileUpload.Dropzone label="Drop images or PDFs" hint="Images and PDF files only" />
	{#each files as file (file.name)}
		<FileUpload.Item {file} />
	{/each}
</FileUpload.Root>
```

- `limits` — `maxFiles` and `maxFileSize` rejections surfaced as an alert line.

```svelte
<script>
	import { FileUpload } from '@fractaldesign/fractalsvelte-ui/file-upload';

	let files = $state([]);
</script>

<FileUpload.Root bind:files multiple maxFiles={3} maxFileSize={64 * 1024}>
	<FileUpload.Dropzone label="Drop up to three small files" hint="Max 3 files, 64 KB each" />
	{#each files as file (file.name)}
		<FileUpload.Item {file} />
	{/each}
</FileUpload.Root>
```

- `disabled` — whole upload disabled: zone, picker and item removal locked.

```svelte
<script>
	import { FileUpload } from '@fractaldesign/fractalsvelte-ui/file-upload';

	let files = $state([]);
</script>

<FileUpload.Root bind:files multiple disabled>
	<FileUpload.Dropzone label="Uploads are closed" hint="This upload cannot be edited" />
	{#each files as file (file.name)}
		<FileUpload.Item {file} />
	{/each}
</FileUpload.Root>
```
