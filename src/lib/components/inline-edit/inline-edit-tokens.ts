export const INLINE_EDIT_VARIANTS = ['title', 'body'] as const;
export type InlineEditVariant = (typeof INLINE_EDIT_VARIANTS)[number];

export const INLINE_EDIT_PHASES = ['idle', 'pending', 'saved', 'failed'] as const;
export type InlineEditPhase = (typeof INLINE_EDIT_PHASES)[number];

export const INLINE_EDIT_CARET_MODES = ['start', 'end', 'all'] as const;
export type InlineEditCaretMode = (typeof INLINE_EDIT_CARET_MODES)[number];

export const INLINE_EDIT_BLURS = ['commit', 'cancel', 'ignore'] as const;
export type InlineEditBlur = (typeof INLINE_EDIT_BLURS)[number];

export function inlineEditVariantClasses(variant: InlineEditVariant): string[] {
	if (variant === 'title') return ['text-bs', 'weight-600', 'lh12'];
	return ['text-md', 'weight-400', 'lh14'];
}

export function inlineEditPhaseText(phase: InlineEditPhase, label: string): string {
	if (phase === 'pending') return `Saving ${label.toLowerCase()}`;
	if (phase === 'saved') return `${label} saved`;
	if (phase === 'failed') return `${label} could not be saved`;
	return '';
}

export const INLINE_EDIT_SAVED_MS = 1600;
