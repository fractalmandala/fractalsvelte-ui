import type { Attachment } from 'svelte/attachments';

export function carouselVars(values: Record<string, number | string>): Attachment<HTMLElement> {
	return (node) => {
		for (const key of Object.keys(values)) {
			node.style.setProperty(`--${key}`, String(values[key]));
		}
	};
}

export function carouselSlideWidth(px: number): Attachment<HTMLElement> {
	return (node) => {
		node.style.width = px > 0 ? `${px}px` : '';
	};
}
