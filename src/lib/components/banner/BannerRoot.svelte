<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		BANNER_DEFAULT_DISMISS_LABEL,
		BANNER_DEFAULT_LABEL,
		BANNER_DEFAULT_SHAPE,
		BANNER_DEFAULT_SIZE,
		BANNER_DEFAULT_TONE,
		BANNER_SHAPE_CLASSES,
		BANNER_SIZE_SPECS,
		BANNER_TONE_FOREGROUND_CLASSES,
		BANNER_TONE_SURFACE_CLASSES,
		type BannerShape,
		type BannerSize,
		type BannerTone
	} from './banner-tokens.js';
	import { setBannerContext, type BannerContextValue } from './context.js';

	export interface BannerRootProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'onkeydown'> {
		tone?: BannerTone;
		size?: BannerSize;
		shape?: BannerShape;
		sticky?: boolean;
		dismissible?: boolean;
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		dismissLabel?: string;
		label?: string;
		animate?: boolean;
		leading?: Snippet;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		tone = BANNER_DEFAULT_TONE,
		size = BANNER_DEFAULT_SIZE,
		shape = BANNER_DEFAULT_SHAPE,
		sticky = false,
		dismissible = false,
		open = $bindable(true),
		onOpenChange,
		dismissLabel = BANNER_DEFAULT_DISMISS_LABEL,
		label = BANNER_DEFAULT_LABEL,
		animate = true,
		leading,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: BannerRootProps = $props();

	const spec = $derived(BANNER_SIZE_SPECS[size]);

	const contextValue: BannerContextValue = {
		tone: () => tone,
		size: () => size,
		iconSize: () => BANNER_SIZE_SPECS[size].icon,
		titleText: () => BANNER_SIZE_SPECS[size].titleText
	};
	setBannerContext(contextValue);

	function setOpen(next: boolean) {
		open = next;
		onOpenChange?.(next);
	}

	function handleKeyDown(event: KeyboardEvent) {
		if (dismissible && event.key === 'Escape') {
			event.stopPropagation();
			setOpen(false);
		}
	}
</script>

{#if open}
	<div
		bind:this={ref}
		role="region"
		aria-label={label}
		data-slot="banner"
		data-tone={tone}
		data-size={size}
		data-shape={shape}
		class={[
			'row wrap ycenter xbetween gap-md wfull border-subtle',
			BANNER_TONE_SURFACE_CLASSES[tone],
			BANNER_TONE_FOREGROUND_CLASSES[tone],
			BANNER_SHAPE_CLASSES[shape],
			spec.pad,
			spec.text,
			sticky ? 'sticky z-sticky' : '',
			animate ? 'pop enter-fade open' : '',
			className
		]}
		onkeydown={handleKeyDown}
		{...restProps}
	>
		{#if leading}
			<div class="row ycenter shrink-0">{@render leading()}</div>
		{/if}
		{@render children?.()}
		{#if dismissible}
			<button
				type="button"
				aria-label={dismissLabel}
				class="bare row ycenter xcenter shrink-0 pointer focus-ring"
				onclick={() => setOpen(false)}
			>
				<Icon icon={luX} size={spec.icon} />
			</button>
		{/if}
	</div>
{/if}
