export const WAVEFORM_MODES = ['static', 'live'] as const;
export type WaveformMode = (typeof WAVEFORM_MODES)[number];

export const WAVEFORM_ANIMS = ['wave', 'stretch', 'none'] as const;
export type WaveformAnim = (typeof WAVEFORM_ANIMS)[number];

export const ANIM_CLASS: Record<WaveformAnim, string | undefined> = {
	wave: 'anim-wave',
	stretch: 'anim-stretch',
	none: undefined
};

export const WAVEFORM_TIME_LAYOUTS = ['both', 'elapsed', 'remaining', 'total'] as const;
export type WaveformTimeLayout = (typeof WAVEFORM_TIME_LAYOUTS)[number];

export const BAR_RUNGS = ['h-xs', 'h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl', 'h-2xl', 'h-3xl'] as const;
export type BarRung = (typeof BAR_RUNGS)[number];

export const DEFAULT_PEAKS = [
	0.2, 0.35, 0.6, 0.45, 0.8, 0.95, 0.7, 0.5, 0.65, 0.85, 0.4, 0.3, 0.55, 0.75, 0.9, 0.6, 0.45,
	0.7, 0.8, 0.5, 0.35, 0.6, 0.85, 0.95, 0.65, 0.4, 0.55, 0.7, 0.9, 0.75, 0.5, 0.35, 0.6, 0.7,
	0.85, 0.65, 0.45, 0.3, 0.5, 0.25, 0.6
] as const;

export function peakToRung(peak: number): BarRung {
	const clamped = Math.max(0, Math.min(1, peak));
	const index = Math.round(clamped * (BAR_RUNGS.length - 1));
	return BAR_RUNGS[index];
}
