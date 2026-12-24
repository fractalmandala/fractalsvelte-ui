import type { TextColor } from '../../tokens.js';

export const SHORTCUT_PLATFORMS = ['auto', 'mac', 'other'] as const;
export type ShortcutPlatform = (typeof SHORTCUT_PLATFORMS)[number];

export const SHORTCUT_PLATFORM_TARGETS = ['mac', 'other'] as const;
export type ShortcutPlatformTarget = (typeof SHORTCUT_PLATFORM_TARGETS)[number];

export const SHORTCUT_MODIFIERS = ['mod', 'meta', 'ctrl', 'alt', 'shift'] as const;
export type ShortcutModifier = (typeof SHORTCUT_MODIFIERS)[number];

export const SHORTCUT_HINT_TONES = ['muted', 'info', 'danger'] as const;
export type ShortcutHintTone = (typeof SHORTCUT_HINT_TONES)[number];

export const HINT_TONE_TEXT: Record<ShortcutHintTone, TextColor> = {
	muted: 'text-muted',
	info: 'text-info',
	danger: 'text-danger'
};

export interface ShortcutChord {
	value: string;
	keys: string[];
	modifiers: ShortcutModifier[];
	main: string;
	platform: ShortcutPlatformTarget;
	labels: string[];
	display: string;
}

export const MODIFIER_ORDER: readonly ShortcutModifier[] = ['mod', 'meta', 'ctrl', 'alt', 'shift'];

export const MODIFIER_KEYS = ['Control', 'Meta', 'Alt', 'Shift', 'OS', 'AltGraph'];

export const MODIFIER_GLYPHS: Record<ShortcutModifier, Record<ShortcutPlatformTarget, string>> = {
	mod: { mac: '⌘', other: 'Ctrl' },
	meta: { mac: '🌐', other: 'Win' },
	ctrl: { mac: '⌃', other: 'Ctrl' },
	alt: { mac: '⌥', other: 'Alt' },
	shift: { mac: '⇧', other: 'Shift' }
};

export const KEY_GLYPHS: Record<string, Record<ShortcutPlatformTarget, string>> = {
	up: { mac: '↑', other: '↑' },
	down: { mac: '↓', other: '↓' },
	left: { mac: '←', other: '←' },
	right: { mac: '→', other: '→' },
	esc: { mac: 'esc', other: 'Esc' },
	enter: { mac: '↵', other: 'Enter' },
	space: { mac: 'space', other: 'Space' },
	backspace: { mac: '⌫', other: 'Backspace' },
	delete: { mac: '⌦', other: 'Del' },
	tab: { mac: '⇥', other: 'Tab' },
	home: { mac: '↖', other: 'Home' },
	end: { mac: '↘', other: 'End' },
	pageup: { mac: '⇞', other: 'PageUp' },
	pagedown: { mac: '⇟', other: 'PageDown' },
	minus: { mac: '-', other: '-' },
	equal: { mac: '=', other: '=' },
	semicolon: { mac: ';', other: ';' },
	quote: { mac: "'", other: "'" },
	comma: { mac: ',', other: ',' },
	period: { mac: '.', other: '.' },
	slash: { mac: '/', other: '/' },
	backquote: { mac: '`', other: '`' },
	backslash: { mac: '\\', other: '\\' },
	bracketleft: { mac: '[', other: '[' },
	bracketright: { mac: ']', other: ']' }
};

const CODE_PREFIXES: readonly { prefix: string; map: (rest: string) => string }[] = [
	{ prefix: 'Key', map: (rest) => rest.toLowerCase() },
	{ prefix: 'Digit', map: (rest) => rest },
	{ prefix: 'Numpad', map: (rest) => `num${rest}` },
	{ prefix: 'Arrow', map: (rest) => rest.toLowerCase() }
];

const CODE_NAMES: Record<string, string> = {
	Space: 'space',
	Enter: 'enter',
	NumpadEnter: 'nucenter',
	Tab: 'tab',
	Escape: 'esc',
	Backspace: 'backspace',
	Delete: 'delete',
	Insert: 'insert',
	Home: 'home',
	End: 'end',
	PageUp: 'pageup',
	PageDown: 'pagedown',
	Minus: 'minus',
	Equal: 'equal',
	Semicolon: 'semicolon',
	Quote: 'quote',
	Comma: 'comma',
	Period: 'period',
	Slash: 'slash',
	Backquote: 'backquote',
	Backslash: 'backslash',
	BracketLeft: 'bracketleft',
	BracketRight: 'bracketright'
};

const FUNCTION_KEY = /^F([1-9]|1[0-2])$/;

export function detectShortcutPlatform(): ShortcutPlatformTarget {
	if (typeof navigator === 'undefined') return 'mac';
	const hint = `${navigator.platform ?? ''} ${navigator.userAgent ?? ''}`;
	return /Mac|iPhone|iPad|iPod/i.test(hint) ? 'mac' : 'other';
}

export function resolveShortcutPlatform(
	platform: ShortcutPlatform,
	fallback: ShortcutPlatformTarget = 'mac'
): ShortcutPlatformTarget {
	if (platform === 'auto') return fallback;
	return platform;
}

export function isModifierKey(key: string): boolean {
	return MODIFIER_KEYS.includes(key);
}

export function keyCodeId(event: KeyboardEvent): string {
	const code = event.code;
	if (code) {
		const named = CODE_NAMES[code];
		if (named) return named;
		if (FUNCTION_KEY.test(code)) return code.toLowerCase();
		for (const entry of CODE_PREFIXES) {
			if (code.startsWith(entry.prefix) && code.length > entry.prefix.length) {
				return entry.map(code.slice(entry.prefix.length));
			}
		}
	}
	const key = event.key;
	if (!key || isModifierKey(key) || key === 'Unidentified') return '';
	const mapped = idFromKey(key);
	if (mapped) return mapped;
	if (FUNCTION_KEY.test(key)) return key.toLowerCase();
	if (key.length === 1) return key.toLowerCase();
	return key.toLowerCase();
}

function idFromKey(key: string): string {
	if (key === ' ') return 'space';
	for (const [id, glyphs] of Object.entries(KEY_GLYPHS)) {
		if (glyphs.mac === key || glyphs.other === key || id === key.toLowerCase()) return id;
	}
	return '';
}

export function keyLabel(id: string, target: ShortcutPlatformTarget): string {
	const glyph = KEY_GLYPHS[id];
	if (glyph) return glyph[target];
	if (id.length === 1) return id.toUpperCase();
	return id;
}

export function modifierLabel(modifier: ShortcutModifier, target: ShortcutPlatformTarget): string {
	return MODIFIER_GLYPHS[modifier][target];
}

const MODIFIER_NAMES: Record<ShortcutModifier, string> = {
	mod: 'Meta',
	meta: 'Meta',
	ctrl: 'Control',
	alt: 'Alt',
	shift: 'Shift'
};

export function ariaShortcuts(chord: ShortcutChord | null): string {
	if (!chord || !chord.value) return '';
	return chord.keys
		.map((key) => {
			if ((MODIFIER_ORDER as readonly string[]).includes(key)) {
				const modifier = key as ShortcutModifier;
				if (modifier === 'mod') return chord.platform === 'mac' ? 'Meta' : 'Control';
				if (modifier === 'ctrl') return chord.platform === 'mac' ? 'Control' : 'Control';
				return MODIFIER_NAMES[modifier];
			}
			return key.length === 1 ? key.toUpperCase() : key;
		})
		.join(' ');
}

export function buildChord(
	modifiers: readonly ShortcutModifier[],
	main: string,
	target: ShortcutPlatformTarget
): ShortcutChord | null {
	const ordered = MODIFIER_ORDER.filter((modifier) => modifiers.includes(modifier));
	const keys = main ? [...ordered, main] : [...ordered];
	if (keys.length === 0) return null;
	const labels = keys.map((key) =>
		(MODIFIER_ORDER as readonly string[]).includes(key) ? modifierLabel(key as ShortcutModifier, target) : keyLabel(key, target)
	);
	return {
		value: keys.join('+'),
		keys,
		modifiers: ordered,
		main,
		platform: target,
		labels,
		display: labels.join(' ')
	};
}

export function normalizeShortcut(
	event: KeyboardEvent,
	target: ShortcutPlatformTarget
): ShortcutChord | null {
	const main = keyCodeId(event);
	if (!main) return null;
	const modifiers: ShortcutModifier[] = [];
	if (event.metaKey) modifiers.push(target === 'mac' ? 'mod' : 'meta');
	if (event.ctrlKey) modifiers.push(target === 'mac' ? 'ctrl' : 'mod');
	if (event.altKey) modifiers.push('alt');
	if (event.shiftKey) modifiers.push('shift');
	return buildChord(modifiers, main, target);
}

export function parseChord(
	value: string,
	target: ShortcutPlatformTarget
): ShortcutChord | null {
	const trimmed = value.trim().toLowerCase();
	if (!trimmed) return null;
	const parts = trimmed.split(/[+\-\s]+/).filter(Boolean);
	const modifiers: ShortcutModifier[] = [];
	let main = '';
	for (const part of parts) {
		if ((SHORTCUT_MODIFIERS as readonly string[]).includes(part)) {
			modifiers.push(part as ShortcutModifier);
		} else if (part === 'cmd' || part === 'command' || part === 'super' || part === 'win') {
			modifiers.push(target === 'mac' ? 'mod' : 'meta');
		} else if (part === 'option') {
			modifiers.push('alt');
		} else if (part === 'control') {
			modifiers.push(target === 'mac' ? 'ctrl' : 'mod');
		} else if (!main) {
			main = part;
		}
	}
	if (!main && modifiers.length === 0) return null;
	return buildChord(modifiers, main, target);
}
