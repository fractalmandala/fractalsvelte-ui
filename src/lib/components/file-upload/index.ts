import FileUploadRoot, { type FileUploadRootProps } from './FileUploadRoot.svelte';
import FileUploadDropzone, { type FileUploadDropzoneProps } from './FileUploadDropzone.svelte';
import FileUploadItem, { type FileUploadItemProps } from './FileUploadItem.svelte';

export const FileUpload = {
	Root: FileUploadRoot,
	Dropzone: FileUploadDropzone,
	Item: FileUploadItem
} as const;

export type { FileUploadRootProps, FileUploadDropzoneProps, FileUploadItemProps };
