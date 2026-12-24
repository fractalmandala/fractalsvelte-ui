export const FILE_UPLOAD_KEY = 'fractalsvelte-ui/file-upload';

export interface FileUploadContext {
	open: () => void;
	ingest: (incoming: FileList | File[]) => void;
	removeFile: (file: File) => void;
	isDisabled: () => boolean;
	multiple: () => boolean;
	accept: () => string;
	files: () => File[];
}

export function matchesAccept(file: File, accept: string): boolean {
	const patterns = accept
		.split(',')
		.map((pattern) => pattern.trim().toLowerCase())
		.filter((pattern) => pattern !== '');
	if (patterns.length === 0) return true;
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return patterns.some((pattern) => {
		if (pattern.startsWith('.')) return name.endsWith(pattern);
		if (pattern.endsWith('*') && pattern.includes('/')) return type.startsWith(pattern.slice(0, -1));
		return type === pattern;
	});
}

export function formatFileSize(bytes: number): string {
	if (bytes < 1024) return `${bytes} B`;
	const units = ['KB', 'MB', 'GB', 'TB'];
	let value = bytes / 1024;
	let unit = 0;
	while (value >= 1024 && unit < units.length - 1) {
		value /= 1024;
		unit += 1;
	}
	return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unit]}`;
}
