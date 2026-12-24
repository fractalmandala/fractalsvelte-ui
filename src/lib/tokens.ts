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

export const SIZES = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl', 'h-2xl', 'h-3xl'] as const;
export type Size = (typeof SIZES)[number];
export const defaultSize: Size = 'h-lg';

export const SHAPES = ['rect', 'mincurved', 'modern', 'curved', 'round'] as const;
export type Shape = (typeof SHAPES)[number];
export const defaultShape: Shape = 'modern';

export const CONTROL_SHAPES = ['rect', 'mincurved', 'modern', 'curved', 'round'] as const;
export type ControlShape = (typeof CONTROL_SHAPES)[number];

export const CONTAINER_SHAPES = ['rect', 'mincurved', 'modern', 'curved'] as const;
export type ContainerShape = (typeof CONTAINER_SHAPES)[number];
export const defaultContainerShape: ContainerShape = 'modern';

export const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type Tone = (typeof TONES)[number];

export const SURFACES = ['elevated', 'outlined', 'vacant', 'overlayed', 'paneled', 'glass'] as const;
export type Surface = (typeof SURFACES)[number];
export const defaultSurface: Surface = 'elevated';

export const OVERLAY_SURFACES = ['elevated', 'overlayed', 'paneled', 'glass'] as const;
export type OverlaySurface = (typeof OVERLAY_SURFACES)[number];
export const defaultOverlaySurface: OverlaySurface = 'elevated';

export const INLINE_SURFACES = ['elevated', 'outlined', 'vacant', 'paneled', 'glass'] as const;
export type InlineSurface = (typeof INLINE_SURFACES)[number];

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

export const PADS = [
	'pad-none',
	'pad-xs',
	'pad-sm',
	'pad-md',
	'pad-bs',
	'pad-lg',
	'pad-xl',
	'pad-2xl'
] as const;
export type Pad = (typeof PADS)[number];
export const defaultPad: Pad = 'pad-bs';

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

export const WIDTHS = [
	'width-xs',
	'width-sm',
	'width-md',
	'width-bs',
	'width-lg',
	'width-xl',
	'width-2xl',
	'width-3xl',
	'width-4xl',
	'width-full'
] as const;
export type Width = (typeof WIDTHS)[number];
export const defaultWidth: Width = 'width-md';

export function resolveWidthClass(width: Width): string {
	return width === 'width-full' ? 'wfull' : width;
}

export const ORIENTATIONS = ['horizontal', 'vertical'] as const;
export type Orientation = (typeof ORIENTATIONS)[number];

export const TEXT_SIZES = [
	'text-xs',
	'text-sm',
	'text-md',
	'text-bs',
	'text-lg',
	'text-xl',
	'text-2xl',
	'text-3xl'
] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export const TEXT_COLORS = [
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
export type TextColor = (typeof TEXT_COLORS)[number];

export const ALIGN_CONTENTS = [
	'xleft',
	'xcenter',
	'xright',
	'xbetween',
	'xcenter mleft',
	'xright mleft'
] as const;
export type AlignContent = (typeof ALIGN_CONTENTS)[number];

export const SIDES = ['top', 'right', 'bottom', 'left'] as const;
export type Side = (typeof SIDES)[number];

export const ALIGNS = ['start', 'center', 'end'] as const;
export type Align = (typeof ALIGNS)[number];

export function resolveMeasureClass(measure: Measure): string {
	return measure === 'measure-full' ? 'wfull' : measure;
}
