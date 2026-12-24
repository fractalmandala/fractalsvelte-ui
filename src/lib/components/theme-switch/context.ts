import { createContext } from 'svelte';
import { DEFAULT_SYSTEM_MEDIA, type ThemeMode, type ThemeResolution } from './theme-switch-tokens.js';

export interface ThemeSwitchContextValue {
	mode: () => ThemeMode;
	resolved: () => ThemeResolution;
	order: () => readonly ThemeMode[];
	disabled: () => boolean;
	media: () => string;
	setMode: (next: ThemeMode) => void;
	cycle: (step?: number) => void;
	registerOption: (value: ThemeMode, node: HTMLElement | null) => void;
	focusOption: (value: ThemeMode) => void;
}

export const [getThemeSwitchContext, setThemeSwitchContext, hasThemeSwitchContext] =
	createContext<ThemeSwitchContextValue>();

const FALLBACK_CONTEXT: ThemeSwitchContextValue = {
	mode: () => 'system',
	resolved: () => 'light',
	order: () => ['light', 'dark', 'system'],
	disabled: () => false,
	media: () => DEFAULT_SYSTEM_MEDIA,
	setMode: () => undefined,
	cycle: () => undefined,
	registerOption: () => undefined,
	focusOption: () => undefined
};

export function useThemeSwitchContext(): ThemeSwitchContextValue {
	return hasThemeSwitchContext() ? getThemeSwitchContext() : FALLBACK_CONTEXT;
}
