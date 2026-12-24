import type { Attachment } from 'svelte/attachments';

export function cssSplit(fraction: number): Attachment<HTMLElement> {
	return (node) => {
		node.style.setProperty('--value', String(fraction));
	};
}

export function cssSplitFill(fraction: number, thickness: number): Attachment<HTMLElement> {
	return (node) => {
		node.style.setProperty('--from', String(fraction));
		node.style.setProperty('--value', String(fraction + thickness));
	};
}
