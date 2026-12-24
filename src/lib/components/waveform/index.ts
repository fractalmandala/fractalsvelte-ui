import WaveformBars, { type WaveformBarsProps } from './WaveformBars.svelte';
import WaveformRoot, { type WaveformRootProps } from './WaveformRoot.svelte';
import WaveformTime, { type WaveformTimeProps } from './WaveformTime.svelte';
import {
	BAR_RUNGS,
	DEFAULT_PEAKS,
	WAVEFORM_ANIMS,
	WAVEFORM_MODES,
	WAVEFORM_TIME_LAYOUTS
} from './waveform-tokens.js';
import type { BarRung, WaveformAnim, WaveformMode, WaveformTimeLayout } from './waveform-tokens.js';

export const Waveform = {
	Root: WaveformRoot,
	Bars: WaveformBars,
	Time: WaveformTime
} as const;

export { BAR_RUNGS, DEFAULT_PEAKS, WAVEFORM_ANIMS, WAVEFORM_MODES, WAVEFORM_TIME_LAYOUTS };
export type { BarRung, WaveformAnim, WaveformMode, WaveformTimeLayout };
export type { WaveformBarsProps, WaveformRootProps, WaveformTimeProps };
