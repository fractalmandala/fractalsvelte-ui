import type { IconData } from '@fractaldesign/icons';
import { luCheck, luCheckCheck, luClock, luSend } from '@fractaldesign/icons/lucide';

export const CHAT_SIDES = ['own', 'other'] as const;
export type ChatSide = (typeof CHAT_SIDES)[number];
export const defaultChatSide: ChatSide = 'other';

export const CHAT_SURFACES = [
	'panel',
	'button',
	'surface',
	'theme',
	'outlined',
	'glass'
] as const;
export type ChatSurface = (typeof CHAT_SURFACES)[number];
export const defaultChatSurface: ChatSurface = 'panel';

export function chatSurfaceClass(surface: ChatSurface): string[] {
	switch (surface) {
		case 'button':
			return ['bg-button', 'text-primary'];
		case 'surface':
			return ['bg-surface', 'border-subtle', 'text-primary'];
		case 'theme':
			return ['bg-theme', 'text-inverse'];
		case 'outlined':
			return ['bg-surface', 'outlined', 'text-primary'];
		case 'glass':
			return ['glass', 'text-primary'];
		default:
			return ['bg-panel', 'text-primary'];
	}
}

export const CHAT_STATUSES = ['sending', 'sent', 'delivered', 'read'] as const;
export type ChatStatus = (typeof CHAT_STATUSES)[number];

export const CHAT_STATUS_ICON: Record<ChatStatus, IconData> = {
	sending: luClock,
	sent: luCheck,
	delivered: luCheckCheck,
	read: luCheckCheck
};

export const CHAT_STATUS_LABEL: Record<ChatStatus, string> = {
	sending: 'Sending',
	sent: 'Sent',
	delivered: 'Delivered',
	read: 'Read'
};

export const CHAT_PENDING_STATUSES: ChatStatus[] = ['sending'];

export function chatIsPending(status: ChatStatus | undefined): boolean {
	return status !== undefined && CHAT_PENDING_STATUSES.includes(status);
}

export const CHAT_SEND_ICON: IconData = luSend;
