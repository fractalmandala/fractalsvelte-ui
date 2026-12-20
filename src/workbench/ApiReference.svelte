<script lang="ts">
	import { parseApi } from './api-table.js';

	interface Props {
		source: string;
	}

	let { source }: Props = $props();

	const sections = $derived(parseApi(source));
</script>

<section class="elevated modern box overflow-hidden wfull min0" data-api-reference>
	<header class="box gap-sm pad-md bb-sub bg-surface ta-l min0">
		<h2 class="card-title text-primary">API Reference</h2>
		<p class="card-desc text-secondary">Every prop, its accepted values, default, and what it does.</p>
	</header>

	<div class="box gap-lg pad-md bg-surface min0">
		{#each sections as section (section.name)}
			<div class="box gap-sm min0" data-api-section={section.name}>
				<h3 class="page-heading-bs text-primary font-mono">{section.name}</h3>
				<div class="scroll-x border modern min0">
					<table class="wfull ta-l">
						<thead class="bg-panel">
							<tr>
								<th class="pad-sm bb-sub text-xs text-muted tt-u weight-600 ta-l">Prop</th>
								<th class="pad-sm bb-sub text-xs text-muted tt-u weight-600 ta-l">Values</th>
								<th class="pad-sm bb-sub text-xs text-muted tt-u weight-600 ta-l">Default</th>
								<th class="pad-sm bb-sub text-xs text-muted tt-u weight-600 ta-l">Description</th>
							</tr>
						</thead>
						<tbody>
							{#each section.rows as row, index (row.prop)}
								<tr>
									<td
										class={[
											'pad-sm text-sm text-primary font-mono weight-500 ta-l',
											index === section.rows.length - 1 ? '' : 'bb-sub'
										]}
									>
										{row.prop}
									</td>
									<td
										class={[
											'pad-sm text-xs text-secondary font-mono ta-l',
											index === section.rows.length - 1 ? '' : 'bb-sub'
										]}
									>
										{row.values}
									</td>
									<td
										class={[
											'pad-sm text-xs text-secondary font-mono ta-l',
											index === section.rows.length - 1 ? '' : 'bb-sub'
										]}
									>
										{row.defaultValue}
									</td>
									<td
										class={[
											'pad-sm text-sm text-secondary ta-l',
											index === section.rows.length - 1 ? '' : 'bb-sub'
										]}
									>
										{row.description}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		{/each}
	</div>
</section>
