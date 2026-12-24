import type { IconData } from '@fractaldesign/icons';
import {
	luCircleCheck,
	luInfo,
	luMessageCircle,
	luTriangleAlert
} from '@fractaldesign/icons/lucide';
import type { Tone } from '../../tokens.js';

export interface NotificationCenterEntry {
	id: string;
	title: string;
	body?: string;
	time?: string;
	datetime?: string;
	tone?: Tone;
	group?: string;
	read?: boolean;
	icon?: IconData;
	href?: string;
	actor?: { name: string; initials?: string; src?: string };
}

export interface NotificationCenterGroup {
	key: string;
	label: string;
	items: NotificationCenterEntry[];
}

export const NOTIFICATION_FILTERS = ['all', 'unread'] as const;
export type NotificationCenterFilter = (typeof NOTIFICATION_FILTERS)[number];
export const defaultNotificationCenterFilter: NotificationCenterFilter = 'all';

export const NOTIFICATION_COUNTS = ['none', 'dot', 'badge'] as const;
export type NotificationCenterCount = (typeof NOTIFICATION_COUNTS)[number];

export const NOTIFICATION_FILTER_LABEL: Record<NotificationCenterFilter, string> = {
	all: 'All',
	unread: 'Unread'
};

export const NOTIFICATION_TONE_ICON: Record<Tone, IconData> = {
	neutral: luMessageCircle,
	info: luInfo,
	success: luCircleCheck,
	warning: luTriangleAlert,
	danger: luTriangleAlert
};

export const NOTIFICATION_MAX_HEIGHTS = [
	'none',
	'max-h-xs',
	'max-h-sm',
	'max-h-md',
	'max-h-bs',
	'max-h-lg',
	'max-h-xl'
] as const;
export type NotificationCenterMaxHeight = (typeof NOTIFICATION_MAX_HEIGHTS)[number];

export function notificationMaxHeightClass(maxHeight: NotificationCenterMaxHeight): string[] {
	if (maxHeight === 'none') return [];
	return [maxHeight, 'scroll-y', 'scroll-thin', 'overflow-hidden'];
}

export function notificationGroupBy(
	entries: NotificationCenterEntry[]
): NotificationCenterGroup[] {
	const groups: NotificationCenterGroup[] = [];
	for (const entry of entries) {
		const key = entry.group ?? '';
		const last = groups[groups.length - 1];
		if (last && last.key === key) {
			last.items.push(entry);
			continue;
		}
		groups.push({ key, label: key, items: [entry] });
	}
	return groups;
}

export function notificationInitials(name: string): string {
	return name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((word) => word.charAt(0).toUpperCase())
		.join('');
}

export const NOTIFICATION_MAX_COUNT = 9;

export function notificationCountLabel(count: number): string {
	return count > NOTIFICATION_MAX_COUNT ? `${NOTIFICATION_MAX_COUNT}+` : String(count);
}
