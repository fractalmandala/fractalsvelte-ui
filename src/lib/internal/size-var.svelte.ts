import type { Attachment } from 'svelte/attachments';

export function cssSize(value: string): Attachment<HTMLElement> {
	return (node) => {
		node.style.setProperty('--size', value);
	};
}
