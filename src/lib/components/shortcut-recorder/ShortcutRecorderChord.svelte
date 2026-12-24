<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Gap, InlineSurface, Size, TextColor, TextSize } from '../../tokens.js';
	import KbdRoot from '../kbd/KbdRoot.svelte';
	import { useShortcutRecorderContext } from './context.js';
	import {
		parseChord,
		resolveShortcutPlatform,
		type ShortcutPlatform,
		type ShortcutPlatformTarget
	} from './shortcut-recorder-tokens.js';

	export interface ShortcutRecorderChordProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		value?: string;
		platform?: ShortcutPlatform;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		gap?: Gap;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet<[string[]]>;
	}

	let {
		value,
		platform = 'auto',
		size = 'h-sm',
		shape = 'mincurved',
		surface = 'paneled',
		textSize = 'text-xs',
		textColor = 'text-secondary',
		gap = 'gap-xs',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ShortcutRecorderChordProps = $props();

	const recorder = useShortcutRecorderContext();

	const target = $derived<ShortcutPlatformTarget>(
		resolveShortcutPlatform(platform, recorder.platform())
	);
	const labels = $derived(
		value !== undefined
			? (parseChord(value, target)?.labels ?? [])
			: (recorder.chord()?.labels ?? [])
	);
</script>

<div
	bind:this={ref}
	class={['row ycenter wmax shrink-0 min0', gap, className]}
	data-slot="shortcut-recorder-chord"
	data-platform={target}
	{...restProps}
>
	{#if children}
		{@render children(labels)}
	{:else}
		{#each labels as label, index (`${index}-${label}`)}
			<KbdRoot {size} {shape} {surface} {textSize} {textColor}>{label}</KbdRoot>
		{/each}
	{/if}
</div>
