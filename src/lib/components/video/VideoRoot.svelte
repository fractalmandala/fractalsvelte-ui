<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { resolveWidthClass, type ContainerShape, type Width } from '../../tokens.js';
	import { setVideoContext } from './context.js';
	import { FITS, FRAMES, type VideoFit, type VideoFrame, type VideoPreload } from './video-tokens.js';
	import VideoControls from './VideoControls.svelte';

	export interface VideoRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'title' | 'src' | 'poster' | 'size' | 'controls' | 'value' | 'slot'
		> {
		src?: string;
		poster?: string;
		title?: string;
		caption?: string;
		captions?: string;
		ratio?: VideoFrame;
		fit?: VideoFit;
		autoplay?: boolean;
		muted?: boolean;
		loop?: boolean;
		preload?: VideoPreload;
		playsinline?: boolean;
		controls?: boolean;
		overlay?: boolean;
		shape?: ContainerShape;
		width?: Width;
		onPlay?: () => void;
		onPause?: () => void;
		onEnded?: () => void;
		onTimeUpdate?: (seconds: number) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		src,
		poster,
		title,
		caption,
		captions,
		ratio = '16-9',
		fit = 'contain',
		autoplay = false,
		muted = $bindable(false),
		loop = false,
		preload = 'metadata',
		playsinline = true,
		controls = false,
		overlay = true,
		shape = 'modern',
		width = 'width-full',
		onPlay,
		onPause,
		onEnded,
		onTimeUpdate,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: VideoRootProps = $props();

	let videoEl = $state<HTMLVideoElement | null>(null);
	let playing = $state(false);
	let currentTime = $state(0);
	let duration = $state(0);

	const fraction = $derived(duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0);

	$effect(() => {
		if (videoEl) videoEl.muted = muted;
	});

	setVideoContext({
		video: () => videoEl,
		playing: () => playing,
		muted: () => muted,
		currentTime: () => currentTime,
		duration: () => duration,
		fraction: () => fraction,
		toggle: () => {
			if (!videoEl) return;
			if (videoEl.paused) void videoEl.play().catch(() => undefined);
			else videoEl.pause();
		},
		toggleMute: () => {
			muted = !muted;
		},
		seek: (next: number) => {
			if (!videoEl || !(videoEl.duration > 0)) return;
			videoEl.currentTime = Math.min(1, Math.max(0, next)) * videoEl.duration;
		}
	});
</script>

<div
	bind:this={ref}
	data-slot="video"
	data-shape={shape}
	class={['box gap-sm', resolveWidthClass(width), className]}
	{...restProps}
>
	{#if title !== undefined && title !== ''}
		<span class="card-title text-primary truncate">{title}</span>
	{/if}
	<div class={['bg-black isolate', FRAMES[ratio], shape]}>
		<video
			bind:this={videoEl}
			{src}
			{poster}
			{autoplay}
			{loop}
			{preload}
			{controls}
			playsinline={playsinline || undefined}
			aria-label={title ?? 'video'}
			class={['wfull hfull', FITS[fit]]}
			onloadedmetadata={(event) => {
				duration = event.currentTarget.duration || 0;
			}}
			ondurationchange={(event) => {
				duration = event.currentTarget.duration || 0;
			}}
			ontimeupdate={(event) => {
				currentTime = event.currentTarget.currentTime || 0;
				onTimeUpdate?.(currentTime);
			}}
			onplay={() => {
				playing = true;
				onPlay?.();
			}}
			onpause={() => {
				playing = false;
				onPause?.();
			}}
			onended={() => {
				playing = false;
				onEnded?.();
			}}
		>
			{#if captions}
				<track kind="captions" src={captions} srclang="en" label="Captions" default />
			{/if}
		</video>
		{#if children}
			{@render children()}
		{:else if overlay}
			<VideoControls />
		{/if}
	</div>
	{#if caption !== undefined && caption !== ''}
		<span class="card-desc text-secondary lh15">{caption}</span>
	{/if}
</div>
