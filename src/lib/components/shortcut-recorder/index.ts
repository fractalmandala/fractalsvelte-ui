import ShortcutRecorderChord, { type ShortcutRecorderChordProps } from './ShortcutRecorderChord.svelte';
import ShortcutRecorderClear, { type ShortcutRecorderClearProps } from './ShortcutRecorderClear.svelte';
import ShortcutRecorderHint, { type ShortcutRecorderHintProps } from './ShortcutRecorderHint.svelte';
import ShortcutRecorderRoot, { type ShortcutRecorderRootProps } from './ShortcutRecorderRoot.svelte';
import ShortcutRecorderTrigger, {
	type ShortcutRecorderTriggerProps
} from './ShortcutRecorderTrigger.svelte';

export const ShortcutRecorder = {
	Root: ShortcutRecorderRoot,
	Trigger: ShortcutRecorderTrigger,
	Chord: ShortcutRecorderChord,
	Clear: ShortcutRecorderClear,
	Hint: ShortcutRecorderHint
} as const;

export type {
	ShortcutRecorderChordProps,
	ShortcutRecorderClearProps,
	ShortcutRecorderHintProps,
	ShortcutRecorderRootProps,
	ShortcutRecorderTriggerProps
};

export {
	HINT_TONE_TEXT,
	KEY_GLYPHS,
	MODIFIER_GLYPHS,
	SHORTCUT_HINT_TONES,
	SHORTCUT_MODIFIERS,
	SHORTCUT_PLATFORMS,
	ariaShortcuts,
	buildChord,
	detectShortcutPlatform,
	isModifierKey,
	normalizeShortcut,
	parseChord,
	type ShortcutChord,
	type ShortcutHintTone,
	type ShortcutModifier,
	type ShortcutPlatform,
	type ShortcutPlatformTarget
} from './shortcut-recorder-tokens.js';
