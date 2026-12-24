import type { Attachment } from 'svelte/attachments';

export function cssIndex(value: string): Attachment<HTMLElement> {
	return (node) => {
		node.style.setProperty('--i', value);
	};
}
