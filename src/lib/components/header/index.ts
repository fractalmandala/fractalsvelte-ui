import HeaderLeading, { type HeaderLeadingProps } from './HeaderLeading.svelte';
import HeaderRoot, { type HeaderRootProps } from './HeaderRoot.svelte';
import HeaderTitle, { type HeaderTitleProps } from './HeaderTitle.svelte';
import HeaderTrailing, { type HeaderTrailingProps } from './HeaderTrailing.svelte';

export const Header = {
	Root: HeaderRoot,
	Leading: HeaderLeading,
	Title: HeaderTitle,
	Trailing: HeaderTrailing
} as const;

export type { HeaderLeadingProps, HeaderRootProps, HeaderTitleProps, HeaderTrailingProps };

export {
	HEADER_PADS,
	HEADER_SURFACES,
	HEADER_WEIGHTS,
	type HeaderLevel,
	type HeaderPad,
	type HeaderSurface,
	type HeaderTag,
	type HeaderWeight
} from './header-tokens.js';
