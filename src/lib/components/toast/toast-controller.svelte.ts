import type { Tone } from '../../tokens.js';
import {
	DEFAULT_TOAST_DURATION,
	DEFAULT_TOAST_LIMIT,
	toastIsSticky
} from './toast-tokens.js';

export interface ToastActionData {
	label: string;
	onClick: (id: string) => void;
	keepsOpen?: boolean;
}

export interface ToastInput {
	id?: string;
	title?: string;
	description?: string;
	tone?: Tone;
	duration?: number;
	dismissible?: boolean;
	action?: ToastActionData;
}

export interface ToastRecord {
	id: string;
	title?: string;
	description?: string;
	tone: Tone;
	duration: number;
	dismissible: boolean;
	action?: ToastActionData;
	version: number;
	open: boolean;
}

export interface ToastControllerOptions {
	duration?: number;
	limit?: number;
}

export interface ToastController {
	readonly toasts: ToastRecord[];
	readonly count: number;
	show: (input: ToastInput) => string;
	update: (id: string, patch: Partial<Omit<ToastInput, 'id'>>) => void;
	dismiss: (id?: string) => void;
	remove: (id: string) => void;
}

export function createToastController(options: ToastControllerOptions = {}): ToastController {
	const baseDuration = options.duration ?? DEFAULT_TOAST_DURATION;
	const limit = options.limit ?? DEFAULT_TOAST_LIMIT;

	let records = $state<ToastRecord[]>([]);
	let seq = 0;

	function show(input: ToastInput): string {
		if (input.id && records.some((record) => record.id === input.id)) {
			update(input.id, input);
			return input.id;
		}
		seq += 1;
		const duration = input.duration ?? baseDuration;
		const record: ToastRecord = {
			id: input.id ?? `toast-${seq}`,
			title: input.title,
			description: input.description,
			tone: input.tone ?? 'info',
			duration: toastIsSticky(duration) ? Infinity : duration,
			dismissible: input.dismissible ?? true,
			action: input.action,
			version: 0,
			open: true
		};
		records = [record, ...records].slice(0, limit);
		return record.id;
	}

	function update(id: string, patch: Partial<Omit<ToastInput, 'id'>>): void {
		records = records.map((record) => {
			if (record.id !== id) return record;
			const duration = patch.duration ?? record.duration;
			return {
				...record,
				title: patch.title !== undefined ? patch.title : record.title,
				description:
					patch.description !== undefined ? patch.description : record.description,
				tone: patch.tone ?? record.tone,
				duration: toastIsSticky(duration) ? Infinity : duration,
				dismissible: patch.dismissible ?? record.dismissible,
				action: patch.action !== undefined ? patch.action : record.action,
				version: record.version + 1,
				open: true
			};
		});
	}

	function dismiss(id?: string): void {
		records = records.map((record) =>
			(id === undefined || record.id === id) && record.open
				? { ...record, open: false }
				: record
		);
	}

	function remove(id: string): void {
		records = records.filter((record) => record.id !== id);
	}

	return {
		get toasts() {
			return records;
		},
		get count() {
			return records.length;
		},
		show,
		update,
		dismiss,
		remove
	};
}
