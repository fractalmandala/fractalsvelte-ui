<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { getContext } from 'svelte';
	import { Icon } from '@fractaldesign/icons';
	import { luFileText, luImage, luX } from '@fractaldesign/icons/lucide';
	import { FILE_UPLOAD_KEY, type FileUploadContext, formatFileSize } from './file-upload-utils.js';

	export interface FileUploadItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		file: File;
		showSize?: boolean;
		onRemove?: (file: File) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		file,
		showSize = true,
		onRemove,
		ref = $bindable(null),
		class: className,
		...restProps
	}: FileUploadItemProps = $props();

	const upload = getContext<FileUploadContext>(FILE_UPLOAD_KEY);

	const isImage = $derived(file.type.startsWith('image/'));
</script>

<div
	bind:this={ref}
	data-slot="file-upload-item"
	class={['row ycenter gap-sm px-sm py-xs mincurved bg-panel wfull min0', className]}
	{...restProps}
>
	<Icon icon={isImage ? luImage : luFileText} size={16} class="text-muted shrink-0" />
	<span class="text-sm truncate grow min0 lh12">{file.name}</span>
	{#if showSize}
		<span class="text-xs text-muted shrink-0 tabular-nums">{formatFileSize(file.size)}</span>
	{/if}
	{#if !upload.isDisabled()}
		<button
			type="button"
			class="bare row xcenter ycenter pointer mincurved pad-xs text-muted focus-ring shrink-0"
			aria-label={`Remove ${file.name}`}
			onclick={() => {
				if (onRemove) onRemove(file);
				else upload.removeFile(file);
			}}
		>
			<Icon icon={luX} size={12} />
		</button>
	{/if}
</div>
