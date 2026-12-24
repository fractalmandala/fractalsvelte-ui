import { createContext } from 'svelte';
import { type BarRung, type WaveformMode } from './waveform-tokens.js';

export interface WaveformContextValue {
	mode: () => WaveformMode;
	barRungs: () => BarRung[];
	barCount: () => number;
	playedCount: () => number;
	animClass: () => string | undefined;
	toneClass: () => string;
	trackClass: () => string;
	shape: () => string;
	barWidth: () => string;
	gapClass: () => string;
	interactive: () => boolean;
	currentTime: () => number;
	duration: () => number;
	seek: (fraction: number) => void;
}

export const [getWaveformContext, setWaveformContext, hasWaveformContext] =
	createContext<WaveformContextValue>();

const FALLBACK_CONTEXT: WaveformContextValue = {
	mode: () => 'static',
	barRungs: () => [],
	barCount: () => 0,
	playedCount: () => 0,
	animClass: () => undefined,
	toneClass: () => 'bg-theme',
	trackClass: () => 'state-hover',
	shape: () => 'round',
	barWidth: () => '4px',
	gapClass: () => 'gap-xs',
	interactive: () => false,
	currentTime: () => 0,
	duration: () => 0,
	seek: () => undefined
};

export function useWaveformContext(): WaveformContextValue {
	return hasWaveformContext() ? getWaveformContext() : FALLBACK_CONTEXT;
}
