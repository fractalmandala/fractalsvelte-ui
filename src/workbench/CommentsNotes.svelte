<script lang="ts">
	import { parseComments } from './comments-notes.js';

	interface Props {
		source: string;
	}

	let { source }: Props = $props();

	const sections = $derived(parseComments(source));
</script>

{#if sections.length > 0}
	<section class="elevated modern box overflow-hidden wfull min0" data-comments-notes>
		<header class="box gap-sm pad-md bb-sub bg-surface ta-l min0">
			<h2 class="card-title text-primary">Implementation Notes</h2>
			<p class="card-desc text-secondary">
				Documentation and design notes extracted from component source files.
			</p>
		</header>

		<div class="box gap-lg pad-md bg-surface min0">
			{#each sections as section (section.name)}
				<div class="box gap-sm min0" data-comments-section={section.name}>
					<h3 class="page-heading-bs text-primary font-mono">{section.name}</h3>
					<ul class="box border modern pad-md gap-sm bg-panel min0">
						{#each section.entries as entry, index (section.name + index)}
							<li class="text-sm text-secondary ta-l">
								{#if entry.member}
									<span class="font-mono weight-500 text-primary">{entry.member}</span>
									<span>: {entry.text}</span>
								{:else}
									<span>{entry.text}</span>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>
{/if}
