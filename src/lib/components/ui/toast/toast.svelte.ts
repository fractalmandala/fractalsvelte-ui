import type { Shape, Surface, Tone } from '../../../internal/types.js';

export interface ToastItem {
	id: number;
	title: string;
	description?: string;
	tone: Tone;
	surface?: Surface;
	shape?: Shape;
}

let items = $state<ToastItem[]>([]);
let nextId = 1;

export const toasts = {
	get items() {
		return items;
	},
	show(item: Omit<ToastItem, 'id'>, duration = 4000) {
		const id = nextId++;
		items.push({ ...item, id });
		setTimeout(() => toasts.dismiss(id), duration);
		return id;
	},
	dismiss(id: number) {
		items = items.filter((item) => item.id !== id);
	}
};
