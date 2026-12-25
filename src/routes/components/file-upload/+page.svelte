<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { FileUpload } from '@fractaldesign/fractalsvelte-ui/file-upload';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/file-upload/api.md?raw';
	import comments from '../../../lib/components/file-upload/comments.md?raw';
	import demos from '../../../lib/components/file-upload/demos.md?raw';

	let single = $state<File[]>([]);
	let gallery = $state<File[]>([]);
	let limited = $state<File[]>([]);

	const ACCEPT_IMAGES_PDF = `image/${'*'},.pdf`;

	function makeFile(name: string, type: string, kilobytes: number): File {
		return new File([new Uint8Array(kilobytes * 1024)], name, { type });
	}

	let locked = $state<File[]>(
		typeof File === 'undefined' ? [] : [makeFile('locked-scan.png', 'image/png', 12)]
	);
</script>

<header class="page-header">
	<h1 class="page-title">File Upload</h1>
	<p class="page-desc text-secondary">
		Native file picker with a drag-and-drop zone, accept filtering and a removable file list.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Basic"
		description="One file at a time through the picker or a drop; each pick replaces the previous."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<FileUpload.Root bind:files={single} inputLabel="Upload cover image">
				<FileUpload.Dropzone label="Drop an image or click to browse" hint="One file at a time" />
				{#each single as file (file.name)}
					<FileUpload.Item {file} />
				{/each}
			</FileUpload.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span>Accepted:</span>
				<span class="px-sm py-xs round text-xs weight-500" data-tone="info">
					{single.length > 0 ? single[0].name : 'None'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multi-accept"
		demos={demos}
		title="Multiple And Accept"
		description="multiple limited to image types and PDFs; other drops report a reason."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<FileUpload.Root bind:files={gallery} multiple accept={ACCEPT_IMAGES_PDF}>
				<FileUpload.Dropzone label="Drop images or PDFs" hint="Images and PDF files only" />
				{#each gallery as file (file.name)}
					<FileUpload.Item {file} />
				{/each}
			</FileUpload.Root>
			<div class="row wrap ycenter gap-sm">
				<Button.Root
					variant="outline"
					size="h-bs"
					onclick={() => (gallery = [...gallery, makeFile('diagram.png', 'image/png', 24)])}
				>
					Add sample image
				</Button.Root>
				<Button.Root
					variant="outline"
					size="h-bs"
					onclick={() => (gallery = [...gallery, makeFile('notes.txt', 'text/plain', 2)])}
				>
					Add rejected .txt
				</Button.Root>
				<span class="text-sm text-secondary">{gallery.length} accepted</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="limits"
		demos={demos}
		title="Limits"
		description="maxFiles=3 and maxFileSize=64 KB; rejected files report their reason."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<FileUpload.Root bind:files={limited} multiple maxFiles={3} maxFileSize={64 * 1024}>
				<FileUpload.Dropzone label="Drop up to three small files" hint="Max 3 files, 64 KB each" />
				{#each limited as file (file.name)}
					<FileUpload.Item {file} />
				{/each}
			</FileUpload.Root>
			<div class="row wrap ycenter gap-sm">
				<Button.Root
					variant="outline"
					size="h-bs"
					onclick={() => (limited = [...limited, makeFile('report.pdf', 'application/pdf', 40)])}
				>
					Add 40 KB file
				</Button.Root>
				<Button.Root
					variant="outline"
					size="h-bs"
					onclick={() => (limited = [...limited, makeFile('huge.zip', 'application/zip', 128)])}
				>
					Add 128 KB file
				</Button.Root>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="The zone, picker and per-item remove controls are all locked."
		align="top"
	>
		<div class="box gap-md wfull measure-md">
			<FileUpload.Root bind:files={locked} multiple disabled>
				<FileUpload.Dropzone label="Uploads are closed" hint="This upload cannot be edited" />
				{#each locked as file (file.name)}
					<FileUpload.Item {file} />
				{/each}
			</FileUpload.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
