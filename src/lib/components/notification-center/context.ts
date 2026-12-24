import { createContext } from 'svelte';
import {
	defaultNotificationCenterFilter,
	type NotificationCenterEntry,
	type NotificationCenterFilter
} from './notification-center-tokens.js';

export interface NotificationCenterContextValue {
	entries: () => NotificationCenterEntry[];
	visible: () => NotificationCenterEntry[];
	filter: () => NotificationCenterFilter;
	totalCount: () => number;
	unreadCount: () => number;
	readCount: () => number;
	activeId: () => string | null;
	expandedId: () => string | null;
	summary: () => string;
	label: () => string;
	isRead: (entry: NotificationCenterEntry) => boolean;
	setFilter: (next: NotificationCenterFilter) => void;
	setActive: (id: string | null) => void;
	toggleExpanded: (id: string) => void;
	setRead: (id: string, read: boolean) => void;
	markAllRead: () => void;
	dismiss: (id: string) => void;
	clearRead: () => void;
	close: () => void;
	registerNode: (id: string, node: HTMLButtonElement | null) => void;
	focusItem: (id: string) => void;
	uid: (part: string) => string;
}

export const [getNotificationCenterContext, setNotificationCenterContext, hasNotificationCenterContext] =
	createContext<NotificationCenterContextValue>();

const NOOP = () => undefined;

const FALLBACK_CONTEXT: NotificationCenterContextValue = {
	entries: () => [],
	visible: () => [],
	filter: () => defaultNotificationCenterFilter,
	totalCount: () => 0,
	unreadCount: () => 0,
	readCount: () => 0,
	activeId: () => null,
	expandedId: () => null,
	summary: () => 'No updates',
	label: () => 'Notifications',
	isRead: (entry) => entry.read === true,
	setFilter: NOOP,
	setActive: NOOP,
	toggleExpanded: NOOP,
	setRead: NOOP,
	markAllRead: NOOP,
	dismiss: NOOP,
	clearRead: NOOP,
	close: NOOP,
	registerNode: NOOP,
	focusItem: NOOP,
	uid: (part) => `notification-center-${part}`
};

export function useNotificationCenterContext(): NotificationCenterContextValue {
	return hasNotificationCenterContext()
		? getNotificationCenterContext()
		: FALLBACK_CONTEXT;
}
