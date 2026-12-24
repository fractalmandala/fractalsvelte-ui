<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import {
		defaultContainerShape,
		type ContainerShape,
		type Gap,
		type InlineSurface,
		type Pad
	} from '../../tokens.js';
	import { useStepperItemContext, type StepperItemState } from './context.js';

	export interface StepperContentProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'hidden' | 'role' | 'aria-labelledby' | 'aria-label'
		> {
		label?: string;
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		keepMounted?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet<[StepperItemState]>;
	}

	let {
		label,
		surface = 'vacant',
		shape = defaultContainerShape,
		pad = 'pad-none',
		gap = 'gap-sm',
		keepMounted = true,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: StepperContentProps = $props();

	const item = useStepperItemContext();

	const position = $derived(item.index());
	const current = $derived(item.status() === 'current');
	const state = $derived<StepperItemState>({
		index: position,
		total: item.total(),
		status: item.status(),
		selected: current,
		locked: item.locked()
	});
</script>

{#if current || keepMounted}
	<div
		bind:this={ref}
		id={item.contentId()}
		role="group"
		aria-label={label || undefined}
		aria-labelledby={label ? undefined : item.triggerId()}
		hidden={!current}
		data-slot="stepper-content"
		data-state={item.status()}
		class={['box min0 wfull', surface, shape, pad, gap, className]}
		{...restProps}
	>
		{@render children?.(state)}
	</div>
{/if}
