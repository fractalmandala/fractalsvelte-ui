import BannerActions, { type BannerActionsProps } from './BannerActions.svelte';
import BannerContent, { type BannerContentProps } from './BannerContent.svelte';
import BannerMedia, { type BannerMediaProps } from './BannerMedia.svelte';
import BannerRoot, { type BannerRootProps } from './BannerRoot.svelte';

export const Banner = {
	Root: BannerRoot,
	Media: BannerMedia,
	Content: BannerContent,
	Actions: BannerActions
} as const;

export type { BannerActionsProps, BannerContentProps, BannerMediaProps, BannerRootProps };

export type { BannerContextValue } from './context.js';

export {
	BANNER_DEFAULT_DISMISS_LABEL,
	BANNER_DEFAULT_LABEL,
	BANNER_DEFAULT_SHAPE,
	BANNER_DEFAULT_SIZE,
	BANNER_DEFAULT_TONE,
	BANNER_SHAPES,
	BANNER_SHAPE_CLASSES,
	BANNER_SIZES,
	BANNER_SIZE_SPECS,
	BANNER_TONES,
	BANNER_TONE_FOREGROUND_CLASSES,
	BANNER_TONE_SURFACE_CLASSES,
	type BannerShape,
	type BannerSize,
	type BannerSizeSpec,
	type BannerTone
} from './banner-tokens.js';
