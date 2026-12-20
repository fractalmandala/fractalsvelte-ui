import SwitchRoot, { type SwitchRootProps } from './SwitchRoot.svelte';
import SwitchThumb, { type SwitchThumbProps } from './SwitchThumb.svelte';

export const Switch = {
	Root: SwitchRoot,
	Thumb: SwitchThumb
} as const;

export type { SwitchRootProps, SwitchThumbProps };
