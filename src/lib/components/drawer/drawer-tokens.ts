export const DRAWER_SIDES = ['start', 'end', 'top', 'bottom'] as const;
export type DrawerSide = (typeof DRAWER_SIDES)[number];
export const defaultDrawerSide: DrawerSide = 'end';

export const DRAWER_EDGE_CLASS: Record<DrawerSide, string> = {
	start: 'at-left',
	end: 'at-right',
	top: 'at-top',
	bottom: 'at-bottom'
};

export const DRAWER_DATA_SIDE: Record<DrawerSide, 'left' | 'right' | 'top' | 'bottom'> = {
	start: 'left',
	end: 'right',
	top: 'top',
	bottom: 'bottom'
};

export const DRAWER_ENTRY_OFFSET: Record<DrawerSide, { x: string; y: string }> = {
	start: { x: '-100%', y: '0' },
	end: { x: '100%', y: '0' },
	top: { x: '0', y: '-100%' },
	bottom: { x: '0', y: '100%' }
};
