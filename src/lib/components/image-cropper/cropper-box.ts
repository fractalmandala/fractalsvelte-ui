import type { Attachment } from 'svelte/attachments';
import type { CropperBox } from './image-cropper-tokens.js';

export function cssRect(box: CropperBox): Attachment<HTMLElement> {
	return (node) => {
		node.style.setProperty('--ix', String(Math.round(box.x)));
		node.style.setProperty('--iy', String(Math.round(box.y)));
		node.style.setProperty('--iw', String(Math.round(box.width)));
		node.style.setProperty('--ih', String(Math.round(box.height)));
	};
}
