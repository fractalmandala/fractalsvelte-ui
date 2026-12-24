import BreadcrumbItem, { type BreadcrumbItemProps } from './BreadcrumbItem.svelte';
import BreadcrumbRoot, { type BreadcrumbRootProps } from './BreadcrumbRoot.svelte';
import type { BreadcrumbContextValue, BreadcrumbEntry } from './context.js';

export const Breadcrumb = {
	Root: BreadcrumbRoot,
	Item: BreadcrumbItem
} as const;

export type { BreadcrumbContextValue, BreadcrumbEntry, BreadcrumbItemProps, BreadcrumbRootProps };

export {
	BREADCRUMB_CHEVRON_ICON,
	BREADCRUMB_ELLIPSIS_ICON,
	BREADCRUMB_SEPARATOR_SPACINGS,
	BREADCRUMB_TOGGLE_CLASS,
	defaultBreadcrumbSeparatorSpacing,
	type BreadcrumbSeparatorSpacing
} from './breadcrumb-tokens.js';
