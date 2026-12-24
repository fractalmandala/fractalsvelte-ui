export const WATERFALL_SIDES = ['buy', 'sell', 'both'] as const;
export type WaterfallSide = (typeof WATERFALL_SIDES)[number];

export const WATERFALL_LEVEL_SIDES = ['buy', 'sell'] as const;
export type WaterfallLevelSide = (typeof WATERFALL_LEVEL_SIDES)[number];

export const SIDE_BAR_CLASS: Record<WaterfallLevelSide, string> = {
	buy: 'bg-success',
	sell: 'bg-danger'
};

export const SIDE_TEXT_CLASS: Record<WaterfallLevelSide, string> = {
	buy: 'text-success',
	sell: 'text-danger'
};

export interface WaterfallLevelData {
	price: number;
	size: number;
	side?: WaterfallLevelSide;
}

export function formatPrice(value: number, decimals: number): string {
	return value.toLocaleString(undefined, {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals
	});
}

export function formatSize(value: number): string {
	if (value >= 1000000) return `${(value / 1000000).toFixed(2)}M`;
	if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
	return `${Math.round(value)}`;
}
