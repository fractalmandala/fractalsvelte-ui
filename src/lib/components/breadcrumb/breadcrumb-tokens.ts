import { luChevronRight, luEllipsis } from '@fractaldesign/icons/lucide';

export const BREADCRUMB_SEPARATOR_SPACINGS = ['mx-xs', 'mx-sm', 'mx-md'] as const;
export type BreadcrumbSeparatorSpacing = (typeof BREADCRUMB_SEPARATOR_SPACINGS)[number];
export const defaultBreadcrumbSeparatorSpacing: BreadcrumbSeparatorSpacing = 'mx-xs';

export const BREADCRUMB_TOGGLE_CLASS =
	'row xcenter ycenter h-md px-xs round text-muted pointer focus-ring state-hover';

export const BREADCRUMB_CHEVRON_ICON = luChevronRight;
export const BREADCRUMB_ELLIPSIS_ICON = luEllipsis;
