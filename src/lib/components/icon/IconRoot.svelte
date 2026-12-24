<script lang="ts">
	import { Icon, type IconData } from '@fractaldesign/icons';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { TONE_TEXT_CLASS } from '../../internal/tone-classes.js';
	import type { TextSize, Tone } from '../../tokens.js';
	import {
		ICON_MOTION_CLASS,
		ICON_SIZE_INHERIT,
		withIconWeight,
		type IconMotion,
		type IconScale,
		type IconWeight
	} from './icon-tokens.js';

	export interface IconRootProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'textContent'> {
		icon: IconData;
		size?: IconScale;
		tone?: Tone;
		weight?: IconWeight;
		motion?: IconMotion;
		textSize?: TextSize;
		label?: string;
		decorative?: boolean;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
	}

	let {
		icon,
		size = 'h-md',
		tone,
		weight,
		motion = 'none',
		textSize,
		label,
		decorative,
		ref = $bindable(null),
		class: className,
		...restProps
	}: IconRootProps = $props();

	const sized = $derived(size !== ICON_SIZE_INHERIT);
	const sizeClass = $derived(sized ? `${size} square` : '');
	const dimension = $derived(sized ? '100%' : '1em');
	const toneClass = $derived(tone ? TONE_TEXT_CLASS[tone] : '');
	const motionClass = $derived(ICON_MOTION_CLASS[motion]);
	const glyph = $derived(weight ? withIconWeight(icon, weight) : icon);
</script>

<span
	bind:this={ref}
	data-slot="icon"
	data-size={size}
	data-tone={tone}
	data-weight={weight}
	class={[
		'inline-flex row xcenter ycenter shrink-0',
		sizeClass,
		toneClass,
		textSize,
		motionClass,
		className
	]}
	{...restProps}
>
	<Icon icon={glyph} size={dimension} title={label} {decorative} />
</span>
