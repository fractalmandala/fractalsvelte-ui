import type { Attachment } from 'svelte/attachments';

export function swipeOffset(x: number): Attachment<HTMLElement> {
	return (node) => {
		node.style.translate = x === 0 ? '' : `${x}px`;
	};
}
