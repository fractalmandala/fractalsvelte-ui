<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { setContext } from 'svelte';
	import {
		FILE_UPLOAD_KEY,
		type FileUploadContext,
		matchesAccept,
		formatFileSize
	} from './file-upload-utils.js';

	export interface FileUploadRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'onchange'> {
		files?: File[];
		name?: string;
		accept?: string;
		multiple?: boolean;
		maxFiles?: number;
		maxFileSize?: number;
		disabled?: boolean;
		inputLabel?: string;
		onFilesChange?: (files: File[]) => void;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		files = $bindable<File[]>([]),
		name,
		accept = '',
		multiple = false,
		maxFiles,
		maxFileSize,
		disabled = false,
		inputLabel,
		onFilesChange,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: FileUploadRootProps = $props();

	let message = $state('');

	function ingest(incoming: FileList | File[]) {
		if (disabled) return;
		const list = Array.from(incoming);
		if (list.length === 0) return;
		const batch = multiple ? list : list.slice(0, 1);
		const rejected: string[] = [];
		let next = [...files];
		let replaced = false;
		for (const file of batch) {
			if (!matchesAccept(file, accept)) {
				rejected.push(`${file.name}: type not accepted`);
				continue;
			}
			if (maxFileSize !== undefined && file.size > maxFileSize) {
				rejected.push(`${file.name}: exceeds ${formatFileSize(maxFileSize)}`);
				continue;
			}
			if (maxFiles !== undefined && next.length >= maxFiles) {
				rejected.push(`${file.name}: max ${maxFiles} files`);
				continue;
			}
			if (!multiple && !replaced) {
				next = [];
				replaced = true;
			}
			next = [...next, file];
		}
		files = next;
		onFilesChange?.(files);
		message = rejected.join('; ');
	}

	setContext<FileUploadContext>(FILE_UPLOAD_KEY, {
		open: () => {
			if (!disabled) ref?.click();
		},
		ingest,
		removeFile: (file) => {
			if (disabled) return;
			files = files.filter((item) => item !== file);
			onFilesChange?.(files);
		},
		isDisabled: () => disabled,
		multiple: () => multiple,
		accept: () => accept,
		files: () => files
	});
</script>

<div data-slot="file-upload" class={['box gap-sm wfull min0', className]} {...restProps}>
	<input
		bind:this={ref}
		type="file"
		class="sr-only"
		data-slot="file-upload-input"
		{name}
		multiple={multiple || undefined}
		accept={accept || undefined}
		disabled={disabled || undefined}
		aria-label={inputLabel ?? (multiple ? 'Upload files' : 'Upload file')}
		onchange={(event) => {
			const input = event.currentTarget;
			const selected = input.files;
			if (selected) ingest(selected);
			input.value = '';
		}}
	/>
	{@render children?.()}
	{#if message}
		<p class="text-xs text-danger" role="alert">{message}</p>
	{/if}
</div>
