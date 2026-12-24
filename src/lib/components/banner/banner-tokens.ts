export const BANNER_TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type BannerTone = (typeof BANNER_TONES)[number];

export const BANNER_SIZES = ['sm', 'md', 'lg'] as const;
export type BannerSize = (typeof BANNER_SIZES)[number];

export const BANNER_SHAPES = ['rect', 'mincurved', 'modern', 'curved'] as const;
export type BannerShape = (typeof BANNER_SHAPES)[number];

export interface BannerSizeSpec {
	pad: string;
	text: string;
	titleText: string;
	icon: number;
}

export const BANNER_SIZE_SPECS: Record<BannerSize, BannerSizeSpec> = {
	sm: { pad: 'pad-sm', text: 'text-sm', titleText: 'text-sm', icon: 16 },
	md: { pad: 'pad-md', text: 'text-sm', titleText: 'text-md', icon: 18 },
	lg: { pad: 'pad-lg', text: 'text-md', titleText: 'text-lg', icon: 20 }
};

export const BANNER_TONE_SURFACE_CLASSES: Record<BannerTone, string> = {
	neutral: 'bg-panel',
	info: 'bg-info',
	success: 'bg-success',
	warning: 'bg-warning',
	danger: 'bg-danger'
};

export const BANNER_TONE_FOREGROUND_CLASSES: Record<BannerTone, string> = {
	neutral: 'text-primary',
	info: 'text-inverse',
	success: 'text-inverse',
	warning: 'text-inverse',
	danger: 'text-inverse'
};

export const BANNER_SHAPE_CLASSES: Record<BannerShape, string> = {
	rect: 'rect',
	mincurved: 'mincurved',
	modern: 'modern',
	curved: 'curved'
};

export const BANNER_DEFAULT_TONE: BannerTone = 'info';
export const BANNER_DEFAULT_SIZE: BannerSize = 'md';
export const BANNER_DEFAULT_SHAPE: BannerShape = 'modern';
export const BANNER_DEFAULT_LABEL = 'Announcement';
export const BANNER_DEFAULT_DISMISS_LABEL = 'Dismiss banner';
