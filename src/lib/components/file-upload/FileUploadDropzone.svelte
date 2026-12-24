<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { getContext } from 'svelte';
	import { Icon } from '@fractaldesign/icons';
	import { luUpload } from '@fractaldesign/icons/lucide';
	import { FILE_UPLOAD_KEY, type FileUploadContext } from './file-upload-utils.js';
	import type { TextSize } from '../../tokens.js';

	export interface FileUploadDropzoneProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'onclick' | 'onkeydown' | 'ondragover' | 'ondragenter' | 'ondragleave' | 'ondrop'
		> {
		label?: string;
		hint?: string;
		textSize?: TextSize;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		label = 'Drop files here or click to browse',
		hint,
		textSize,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FileUploadDropzoneProps = $props();

	const upload = getContext<FileUploadContext>(FILE_UPLOAD_KEY);

	let depth = $state(0);
	const dragging = $derived(depth > 0);
</script>

<div
	bind:this={ref}
	data-slot="file-upload-dropzone"
	data-dragging={dragging ? '' : undefined}
	role="button"
	tabindex={upload.isDisabled() ? undefined : 0}
	aria-disabled={upload.isDisabled() ? 'true' : undefined}
	class={[
		'box ycenter xcenter gap-sm wfull min0 pad-xl border-dashed modern bg-panel pointer focus-ring ta-c',
		dragging ? 'border-strong bg-input' : '',
		textSize,
		className
	]}
	{...restProps}
	onclick={() => upload.open()}
	onkeydown={(event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			upload.open();
		}
	}}
	ondragenter={(event) => {
		event.preventDefault();
		if (!upload.isDisabled()) depth += 1;
	}}
	ondragover={(event) => event.preventDefault()}
	ondragleave={() => {
		if (depth > 0) depth -= 1;
	}}
	ondrop={(event) => {
		event.preventDefault();
		depth = 0;
		upload.ingest(event.dataTransfer?.files ?? []);
	}}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon icon={luUpload} size={22} class="text-muted" />
		<span>{label}</span>
		{#if hint}
			<span class="text-xs text-muted">{hint}</span>
		{/if}
	{/if}
</div>
