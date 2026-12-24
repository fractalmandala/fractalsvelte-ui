import VideoControls, { type VideoControlsProps } from './VideoControls.svelte';
import VideoMuteButton, { type VideoMuteButtonProps } from './VideoMuteButton.svelte';
import VideoPlayButton, { type VideoPlayButtonProps } from './VideoPlayButton.svelte';
import VideoRoot, { type VideoRootProps } from './VideoRoot.svelte';
import VideoSeekBar, { type VideoSeekBarProps } from './VideoSeekBar.svelte';
import VideoTime, { type VideoTimeProps } from './VideoTime.svelte';
import { VIDEO_FITS, VIDEO_FRAMES, VIDEO_PRELOADS, VIDEO_TIME_LAYOUTS } from './video-tokens.js';
import type { VideoFit, VideoFrame, VideoPreload, VideoTimeLayout } from './video-tokens.js';

export const Video = {
	Root: VideoRoot,
	Controls: VideoControls,
	PlayButton: VideoPlayButton,
	MuteButton: VideoMuteButton,
	SeekBar: VideoSeekBar,
	Time: VideoTime
} as const;

export { VIDEO_FITS, VIDEO_FRAMES, VIDEO_PRELOADS, VIDEO_TIME_LAYOUTS };
export type { VideoFit, VideoFrame, VideoPreload, VideoTimeLayout };
export type {
	VideoControlsProps,
	VideoMuteButtonProps,
	VideoPlayButtonProps,
	VideoRootProps,
	VideoSeekBarProps,
	VideoTimeProps
};
