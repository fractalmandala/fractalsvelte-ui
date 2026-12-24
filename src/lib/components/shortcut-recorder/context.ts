import { createContext } from 'svelte';
import type { ShortcutChord, ShortcutHintTone, ShortcutPlatformTarget } from './shortcut-recorder-tokens.js';

export interface ShortcutRecorderContextValue {
	value: () => string;
	chord: () => ShortcutChord | null;
	recording: () => boolean;
	disabled: () => boolean;
	placeholder: () => string;
	recordingLabel: () => string;
	platform: () => ShortcutPlatformTarget;
	message: () => string;
	tone: () => ShortcutHintTone;
	begin: () => void;
	commit: (chord: ShortcutChord | null) => void;
	commitEmpty: () => void;
	cancel: () => void;
	reject: (message: string) => void;
}

export const [getShortcutRecorderContext, setShortcutRecorderContext, hasShortcutRecorderContext] =
	createContext<ShortcutRecorderContextValue>();

const FALLBACK_CHORD: ShortcutChord = {
	value: '',
	keys: [],
	modifiers: [],
	main: '',
	platform: 'mac',
	labels: [],
	display: ''
};

const FALLBACK_CONTEXT: ShortcutRecorderContextValue = {
	value: () => '',
	chord: () => FALLBACK_CHORD,
	recording: () => false,
	disabled: () => false,
	placeholder: () => 'No shortcut',
	recordingLabel: () => 'Press a key combination',
	platform: () => 'mac',
	message: () => '',
	tone: () => 'muted',
	begin: () => undefined,
	commit: () => undefined,
	commitEmpty: () => undefined,
	cancel: () => undefined,
	reject: () => undefined
};

export function useShortcutRecorderContext(): ShortcutRecorderContextValue {
	return hasShortcutRecorderContext() ? getShortcutRecorderContext() : FALLBACK_CONTEXT;
}
