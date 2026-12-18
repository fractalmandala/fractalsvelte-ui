<script lang="ts">
	import { RatingGroup as BitsRatingGroup } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luStar } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'rating-group'> {
		value?: number;
		max?: number;
		disabled?: boolean;
		label: string;
		class?: string;
	}

	let { value = $bindable(0), max = 5, disabled = false, label, class: className, ...rest }: Props = $props();

	const resolved = $derived(resolveStyle('rating-group', rest, { gap: 'gap-xs' }));
	const s = $derived(resolved.style);
</script>

<BitsRatingGroup.Root
	bind:value
	{max}
	{disabled}
	allowHalf
	aria-label={label}
	data-text-size={s.textSize}
	class={['row', s.gap, className]}
>
	{#snippet children({ items })}
		{#each items as item (item.index)}
			<BitsRatingGroup.Item index={item.index} class="row pointer focus-ring">
				{#snippet children({ state })}
					<span data-rating-item data-state={state} class="row">
						<Icon icon={luStar} fill={state === 'active' ? 'currentColor' : 'none'} />
					</span>
				{/snippet}
			</BitsRatingGroup.Item>
		{/each}
	{/snippet}
</BitsRatingGroup.Root>
