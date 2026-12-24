export const MOBILE_NAV_SIDES = ['start', 'end', 'top', 'bottom'] as const;
export type MobileNavSide = (typeof MOBILE_NAV_SIDES)[number];
export const defaultMobileNavSide: MobileNavSide = 'start';

export const MOBILE_NAV_EDGE_CLASS: Record<MobileNavSide, string> = {
	start: 'at-left',
	end: 'at-right',
	top: 'at-top',
	bottom: 'at-bottom'
};

export const MOBILE_NAV_ENTRY_OFFSET: Record<MobileNavSide, { x: string; y: string }> = {
	start: { x: '-100%', y: '0' },
	end: { x: '100%', y: '0' },
	top: { x: '0', y: '-100%' },
	bottom: { x: '0', y: '100%' }
};

export const MOBILE_NAV_SCROLL_CLASS: Record<MobileNavSide, string[]> = {
	start: ['scroll-y', 'scroll-thin'],
	end: ['scroll-y', 'scroll-thin'],
	top: [],
	bottom: []
};
