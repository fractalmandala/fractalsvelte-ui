import { createContext } from 'svelte';
import type { ContainerShape, Gap, Measure, Pad, TextSize } from '../../tokens.js';
import {
	defaultChatSide,
	defaultChatSurface,
	type ChatSide,
	type ChatSurface
} from './chat-bubble-tokens.js';

export interface ChatBubbleContextValue {
	side: () => ChatSide;
	surface: () => ChatSurface;
	shape: () => ContainerShape;
	pad: () => Pad;
	gap: () => Gap;
	textSize: () => TextSize;
	measure: () => Measure;
	tail: () => boolean;
	uid: (part: string) => string;
}

export const [getChatBubbleContext, setChatBubbleContext, hasChatBubbleContext] =
	createContext<ChatBubbleContextValue>();

const FALLBACK_CONTEXT: ChatBubbleContextValue = {
	side: () => defaultChatSide,
	surface: () => defaultChatSurface,
	shape: () => 'modern',
	pad: () => 'pad-bs',
	gap: () => 'gap-xs',
	textSize: () => 'text-md',
	measure: () => 'measure-md',
	tail: () => false,
	uid: (part) => `chat-bubble-${part}`
};

export function useChatBubbleContext(): ChatBubbleContextValue {
	return hasChatBubbleContext() ? getChatBubbleContext() : FALLBACK_CONTEXT;
}
