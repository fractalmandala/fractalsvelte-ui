export const SIDE_NAV_SEPARATORS = ['mx-xs', 'mx-sm', 'mx-md'] as const;
export type SideNavSeparatorSpacing = (typeof SIDE_NAV_SEPARATORS)[number];
export const defaultSideNavSeparatorSpacing: SideNavSeparatorSpacing = 'mx-sm';

export const SIDE_NAV_HEADING_CLASS = 'nav-header truncate weight-500';
