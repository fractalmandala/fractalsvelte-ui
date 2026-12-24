export const TAG_SIZES = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl'] as const;
export type TagSize = (typeof TAG_SIZES)[number];

export const TAG_SHAPES = ['rect', 'mincurved', 'modern', 'curved', 'round'] as const;
export type TagShape = (typeof TAG_SHAPES)[number];

export const TAG_TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type TagTone = (typeof TAG_TONES)[number];

export const TAG_VARIANTS = ['primary', 'secondary', 'themed', 'outline', 'ghost', 'neutral'] as const;
export type TagVariant = (typeof TAG_VARIANTS)[number];

export const TAG_TEXT_SIZES = ['text-xs', 'text-sm', 'text-md', 'text-bs', 'text-lg'] as const;
export type TagTextSize = (typeof TAG_TEXT_SIZES)[number];

export const TAG_GAPS = ['gap-xs', 'gap-sm', 'gap-md', 'gap-bs', 'gap-lg'] as const;
export type TagGap = (typeof TAG_GAPS)[number];

export const TAG_ORIENTATIONS = ['vertical', 'horizontal'] as const;
export type TagOrientation = (typeof TAG_ORIENTATIONS)[number];

export const defaultTagSize: TagSize = 'h-sm';
export const defaultTagShape: TagShape = 'mincurved';
export const defaultTagVariant: TagVariant = 'secondary';
export const defaultTagTone: TagTone = 'neutral';
export const defaultTagTextSize: TagTextSize = 'text-sm';
export const defaultTagGap: TagGap = 'gap-xs';
