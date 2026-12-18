<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';
	import { toasts } from './toast.svelte.js';

	interface Props extends StylePropsFor<'toast'> {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('toast', rest, {
			gap: 'gap-sm',
			surface: 'overlayed',
			shape: 'mincurved',
			pad: 'pad-md',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<div class={['toaster box', s.gap, className]} role="region" aria-label="Notifications">
	{#each toasts.items as item (item.id)}
		<div
			class={['row ycenter xbetween gap-sm', item.surface ?? s.surface, s.pad, s.textColor]}
			data-tone={item.tone ?? s.tone}
			data-shape={item.shape ?? s.shape}
			role="status"
		>
			<div class="box gap-xs">
				<p class="weight-600" data-text-size={s.textSize}>{item.title}</p>
				{#if item.description}<p class="text-muted text-xs">{item.description}</p>{/if}
			</div>
			<button
				type="button"
				data-variant="ghost"
				data-size="h-sm"
				data-shape="round"
				aria-label="Dismiss"
				onclick={() => toasts.dismiss(item.id)}
				class="row xcenter ycenter pointer focus-ring"
			>
				<Icon icon={luX} />
			</button>
		</div>
	{/each}
</div>
