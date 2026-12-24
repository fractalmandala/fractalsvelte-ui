<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luLoaderCircle, luX } from '@fractaldesign/icons/lucide';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { buildButtonAttrs, buildButtonClasses } from '../../internal/button-props.js';
	import type { ControlShape, Gap, Pad, Size, TextSize } from '../../tokens.js';
	import { useInlineEditContext } from './context.js';

	export interface InlineEditActionsProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'onclick'> {
		saveLabel?: string;
		cancelLabel?: string;
		pendingLabel?: string;
		size?: Size;
		shape?: ControlShape;
		textSize?: TextSize;
		gap?: Gap;
		pad?: Pad;
		icon?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
	}

	let {
		saveLabel = 'Save',
		cancelLabel = 'Cancel',
		pendingLabel = 'Saving',
		size = 'h-sm',
		shape = 'modern',
		textSize = 'text-sm',
		gap = 'gap-sm',
		pad = 'pad-xs',
		icon = true,
		ref = $bindable(null),
		class: className,
		...restProps
	}: InlineEditActionsProps = $props();

	const ctx = useInlineEditContext();

	const pending = $derived(ctx.phase() === 'pending');

	const saveAttrs = $derived(
		buildButtonAttrs({ variant: 'primary', size, shape, textSize, pending })
	);
	const cancelAttrs = $derived(buildButtonAttrs({ variant: 'ghost', size, shape, textSize }));
	const saveClasses = $derived(
		buildButtonClasses({ pad, gap: 'gap-xs', class: ['weight-500', pending ? 'dim' : ''].join(' ') })
	);
	const cancelClasses = $derived(buildButtonClasses({ pad, gap: 'gap-xs' }));
</script>

{#if ctx.editing()}
	<div
		bind:this={ref}
		data-slot="inline-edit-actions"
		class={['row', 'wrap', 'ycenter', gap, 'min0', className]}
		{...restProps}
	>
		<button
			type="button"
			data-slot="inline-edit-save"
			class={saveClasses}
			{...saveAttrs}
			onclick={() => ctx.submit()}
		>
			{#if icon}
				<span class={['row', 'ycenter', 'xcenter', 'shrink-0', pending ? 'anim-spin' : ''].join(' ')} aria-hidden="true">
					<Icon icon={pending ? luLoaderCircle : luCheck} size={13} />
				</span>
			{/if}
			{pending ? pendingLabel : saveLabel}
		</button>
		<button
			type="button"
			data-slot="inline-edit-cancel"
			class={cancelClasses}
			{...cancelAttrs}
			onclick={() => ctx.cancel()}
		>
			{#if icon}
				<span class="row ycenter xcenter shrink-0" aria-hidden="true">
					<Icon icon={luX} size={13} />
				</span>
			{/if}
			{cancelLabel}
		</button>
	</div>
{/if}
