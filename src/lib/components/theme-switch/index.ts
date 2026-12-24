import ThemeSwitchGroup, { type ThemeSwitchGroupProps } from './ThemeSwitchGroup.svelte';
import ThemeSwitchOption, { type ThemeSwitchOptionProps } from './ThemeSwitchOption.svelte';
import ThemeSwitchRoot, { type ThemeSwitchRootProps } from './ThemeSwitchRoot.svelte';
import ThemeSwitchToggle, { type ThemeSwitchToggleProps } from './ThemeSwitchToggle.svelte';

export const ThemeSwitch = {
	Root: ThemeSwitchRoot,
	Group: ThemeSwitchGroup,
	Option: ThemeSwitchOption,
	Toggle: ThemeSwitchToggle
} as const;

export type {
	ThemeSwitchGroupProps,
	ThemeSwitchOptionProps,
	ThemeSwitchRootProps,
	ThemeSwitchToggleProps
};

export {
	MODE_HINTS,
	MODE_ICONS,
	MODE_LABELS,
	THEME_MODES,
	type ThemeMode,
	type ThemeResolution
} from './theme-switch-tokens.js';
