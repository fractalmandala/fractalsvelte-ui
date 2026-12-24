import { createContext } from 'svelte';

export interface VideoContextValue {
	video: () => HTMLVideoElement | null;
	playing: () => boolean;
	muted: () => boolean;
	currentTime: () => number;
	duration: () => number;
	fraction: () => number;
	toggle: () => void;
	toggleMute: () => void;
	seek: (fraction: number) => void;
}

export const [getVideoContext, setVideoContext, hasVideoContext] =
	createContext<VideoContextValue>();

const FALLBACK_CONTEXT: VideoContextValue = {
	video: () => null,
	playing: () => false,
	muted: () => false,
	currentTime: () => 0,
	duration: () => 0,
	fraction: () => 0,
	toggle: () => undefined,
	toggleMute: () => undefined,
	seek: () => undefined
};

export function useVideoContext(): VideoContextValue {
	return hasVideoContext() ? getVideoContext() : FALLBACK_CONTEXT;
}
