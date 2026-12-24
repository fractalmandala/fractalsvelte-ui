import IconRoot, { type IconRootProps } from './IconRoot.svelte';

export const Icon = {
	Root: IconRoot
} as const;

export type { IconRootProps };

export {
	ICON_MOTIONS,
	ICON_SIZES,
	ICON_SIZE_INHERIT,
	ICON_WEIGHTS,
	type IconMotion,
	type IconScale,
	type IconWeight
} from './icon-tokens.js';

export type { AnimationTrigger, IconData, IconSize } from '@fractaldesign/icons';
