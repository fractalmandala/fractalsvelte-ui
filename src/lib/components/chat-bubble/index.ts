import ChatBubbleActions, { type ChatBubbleActionsProps } from './ChatBubbleActions.svelte';
import ChatBubbleAvatar, { type ChatBubbleAvatarProps } from './ChatBubbleAvatar.svelte';
import ChatBubbleBody, { type ChatBubbleBodyProps } from './ChatBubbleBody.svelte';
import ChatBubbleMeta, { type ChatBubbleMetaProps } from './ChatBubbleMeta.svelte';
import ChatBubbleName, { type ChatBubbleNameProps } from './ChatBubbleName.svelte';
import ChatBubbleRoot, { type ChatBubbleRootProps } from './ChatBubbleRoot.svelte';
import type { ChatBubbleContextValue } from './context.js';

export const ChatBubble = {
	Root: ChatBubbleRoot,
	Avatar: ChatBubbleAvatar,
	Name: ChatBubbleName,
	Body: ChatBubbleBody,
	Meta: ChatBubbleMeta,
	Actions: ChatBubbleActions
} as const;

export type {
	ChatBubbleActionsProps,
	ChatBubbleAvatarProps,
	ChatBubbleBodyProps,
	ChatBubbleContextValue,
	ChatBubbleMetaProps,
	ChatBubbleNameProps,
	ChatBubbleRootProps
};

export {
	CHAT_SIDES,
	CHAT_STATUSES,
	CHAT_STATUS_ICON,
	CHAT_STATUS_LABEL,
	CHAT_SURFACES,
	chatIsPending,
	chatSurfaceClass,
	defaultChatSide,
	defaultChatSurface,
	type ChatSide,
	type ChatStatus,
	type ChatSurface
} from './chat-bubble-tokens.js';

export { useChatBubbleContext } from './context.js';
