export const VARIANTS = [
	'primary',
	'secondary',
	'themed',
	'outline',
	'ghost',
	'link',
	'info',
	'success',
	'warning',
	'danger',
	'neutral'
] as const;
export type Variant = (typeof VARIANTS)[number];

export const SPACES = ['xs', 'sm', 'md', 'bs', 'lg', 'xl', '2xl', '3xl'] as const;
export type Space = (typeof SPACES)[number];

export const GROUPINGS = ['contained', 'separated', 'flush'] as const;
export type Grouping = (typeof GROUPINGS)[number];

export const TEXTALIGNS = ['left', 'center', 'right'] as const;
export type TextAlign = (typeof TEXTALIGNS)[number];

export const SIZES = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl', 'h-2xl', 'h-3xl'] as const;
export type Size = (typeof SIZES)[number];
export const defaultSize: Size = 'h-lg';

export const GAPS = [
	'',
	'gap-xs',
	'gap-sm',
	'gap-md',
	'gap-bs',
	'gap-lg',
	'gap-xl',
	'gap-2xl',
	'gap-3xl'
] as const;
export type Gap = (typeof GAPS)[number];
export const defaultGap: Gap = 'gap-bs';

export const SHAPES = ['rect', 'mincurved', 'modern', 'curved', 'round'] as const;
export type Shape = (typeof SHAPES)[number];

export const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type Tone = (typeof TONES)[number];

export const RESIZES = ['none', 'vertical', 'horizontal', 'both'] as const;
export type Resize = (typeof RESIZES)[number];

export const MEASURES = [
	'measure-xs',
	'measure-sm',
	'measure-md',
	'measure-bs',
	'measure-lg',
	'measure-xl',
	'measure-2xl',
	'measure-3xl',
	'measure-4xl',
	'measure-full'
] as const;
export type Measure = (typeof MEASURES)[number];

export const DENSITIES = ['compact', 'cozy', 'comfortable'] as const;
export type Density = (typeof DENSITIES)[number];

export const MOTIONS = ['off', 'calm', 'playful'] as const;
export type MotionPreset = (typeof MOTIONS)[number];

export const SIDES = ['top', 'right', 'bottom', 'left'] as const;
export type Side = (typeof SIDES)[number];

export const PLACEMENTS = [
	'top',
	'top-start',
	'top-end',
	'bottom',
	'bottom-start',
	'bottom-end',
	'left',
	'left-start',
	'left-end',
	'right',
	'right-start',
	'right-end'
] as const;
export type Placement = (typeof PLACEMENTS)[number];

export function parsePlacement(placement: Placement): {
	side: Side;
	align: 'start' | 'center' | 'end';
} {
	const [side, align = 'center'] = placement.split('-') as [Side, 'start' | 'end' | undefined];
	return { side, align };
}

export const SURFACES = [
	'elevated',
	'outlined',
	'vacant',
	'overlayed',
	'paneled',
	'glass'
] as const;
export type Surface = (typeof SURFACES)[number];

export const PADS = [
	'',
	'pad-none',
	'pad-xs',
	'pad-sm',
	'pad-md',
	'pad-bs',
	'pad-lg',
	'pad-xl',
	'pad-2xl',
	'pad-3xl'
] as const;
export type Pad = (typeof PADS)[number];

export const ORIENTATIONS = ['horizontal', 'vertical'] as const;
export type Orientation = (typeof ORIENTATIONS)[number];

export const TEXTSIZES = [
	'text-xs',
	'text-sm',
	'text-md',
	'text-bs',
	'text-lg',
	'text-xl',
	'text-2xl',
	'text-3xl',
	'text-4xl',
	'text-5xl'
] as const;
export type TextSize = (typeof TEXTSIZES)[number];

export const TEXTSECSIZES = [
	'text-xs',
	'text-sm',
	'text-md',
	'text-bs',
	'text-lg',
	'text-xl',
	'text-2xl',
	'text-3xl',
	'text-4xl',
	'text-5xl'
] as const;
export type TextSecSize = (typeof TEXTSECSIZES)[number];

export const TEXTCOLORS = [
	'text-primary',
	'text-secondary',
	'text-muted',
	'text-inverse',
	'text-white',
	'text-black',
	'text-neutral',
	'text-info',
	'text-success',
	'text-warning',
	'text-danger'
] as const;
export type TextColor = (typeof TEXTCOLORS)[number];

export const TEXTSECCOLORS = [
	'text-primary',
	'text-secondary',
	'text-muted',
	'text-inverse',
	'text-white',
	'text-black',
	'text-neutral',
	'text-info',
	'text-success',
	'text-warning',
	'text-danger'
] as const;
export type TextSecColor = (typeof TEXTSECCOLORS)[number];

export const ALIGNCONTENTS = [
	'xleft',
	'xcenter',
	'xright',
	'xbetween',
	'xcenter mleft',
	'xright mleft'
] as const;
export type AlignContent = (typeof ALIGNCONTENTS)[number];
