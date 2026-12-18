<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface TableColumn {
		key: string;
		label: string;
		align?: 'start' | 'end';
	}

	interface Props extends HTMLAttributes<HTMLDivElement>, StylePropsFor<'table'> {
		columns: TableColumn[];
		rows: Record<string, string | number>[];
		caption?: string;
	}

	let { columns, rows, caption, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('table', rest, {
			surface: 'outlined',
			shape: 'mincurved',
			textSize: 'text-sm',
			textColor: 'text-primary'
		})
	);
	const s = $derived(resolved.style);
</script>

<div
	{...resolved.attrs}
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['scroll-x', s.surface, className]}
>
	<table class="table wfull" data-table>
		{#if caption}<caption class="text-muted text-xs ta-l pad-sm">{caption}</caption>{/if}
		<thead>
			<tr>
				{#each columns as column (column.key)}
					<th
						scope="col"
						class={['text-muted text-xs weight-600 px-md py-sm', column.align === 'end' ? 'ta-r' : 'ta-l']}
					>
						{column.label}
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rows as row, index (index)}
				<tr>
					{#each columns as column (column.key)}
						<td
							class={['px-md py-sm tabular-nums', s.textColor, column.align === 'end' ? 'ta-r' : 'ta-l']}
						>
							{row[column.key]}
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>
