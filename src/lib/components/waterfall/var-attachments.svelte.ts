import type { Attachment } from 'svelte/attachments';

export function cssFill(value: number, from = 0): Attachment<HTMLElement> {
	return (node) => {
		node.style.setProperty('--value', String(value));
		node.style.setProperty('--from', String(from));
	};
}

export function cssIndex(value: string): Attachment<HTMLElement> {
	return (node) => {
		node.style.setProperty('--i', value);
	};
}
