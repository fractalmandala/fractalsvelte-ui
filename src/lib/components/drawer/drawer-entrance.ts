import type { Attachment } from 'svelte/attachments';
import { DRAWER_ENTRY_OFFSET, type DrawerSide } from './drawer-tokens.js';

export function sheetEntrance(side: DrawerSide): Attachment<HTMLElement> {
	return (node) => {
		const offset = DRAWER_ENTRY_OFFSET[side];
		node.style.setProperty('--enter-scale', '1');
		node.style.setProperty('--enter-x', offset.x);
		node.style.setProperty('--enter-y', offset.y);
	};
}
