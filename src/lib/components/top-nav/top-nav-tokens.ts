export const TOP_NAV_VARIANTS = ['underline', 'pill', 'plain'] as const;
export type TopNavVariant = (typeof TOP_NAV_VARIANTS)[number];
export const defaultTopNavVariant: TopNavVariant = 'underline';

export const TOP_NAV_CURRENT_CLASS: Record<TopNavVariant, string> = {
	underline: 'text-theme underline-always',
	pill: 'bg-panel text-primary',
	plain: 'text-theme weight-600'
};
