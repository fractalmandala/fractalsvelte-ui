import type { IconData } from '@fractaldesign/icons';
import { luMoon, luMonitor, luSun } from '@fractaldesign/icons/lucide';

export const THEME_MODES = ['light', 'dark', 'system'] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export const THEME_RESOLUTIONS = ['light', 'dark'] as const;
export type ThemeResolution = (typeof THEME_RESOLUTIONS)[number];

export const MODE_LABELS: Record<ThemeMode, string> = {
	light: 'Light',
	dark: 'Dark',
	system: 'System'
};

export const MODE_HINTS: Record<ThemeMode, string> = {
	light: 'Always light',
	dark: 'Always dark',
	system: 'Follows the operating system'
};

export const MODE_ICONS: Record<ThemeMode, IconData> = {
	light: luSun,
	dark: luMoon,
	system: luMonitor
};

export const DEFAULT_MODE_ATTRIBUTE = 'data-mode';
export const DEFAULT_MODE_STORAGE_KEY = 'fractalsvelte-ui-mode';
export const DEFAULT_SYSTEM_MEDIA = '(prefers-color-scheme: dark)';

export function isThemeMode(value: unknown): value is ThemeMode {
	return value === 'light' || value === 'dark' || value === 'system';
}

export function resolveMode(mode: ThemeMode, prefersDark: boolean): ThemeResolution {
	if (mode === 'system') return prefersDark ? 'dark' : 'light';
	return mode;
}

export function stepMode(
	order: readonly ThemeMode[],
	current: ThemeMode,
	step = 1
): ThemeMode {
	const total = order.length;
	if (total === 0) return current;
	const index = order.indexOf(current);
	const start = index < 0 ? 0 : index;
	return order[(((start + step) % total) + total) % total];
}
