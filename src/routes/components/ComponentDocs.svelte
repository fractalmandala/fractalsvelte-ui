<script lang="ts">
	import { Button, COMPONENT_SPEC, type ComponentName, type StylePropKey } from '#lib';
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luCopy } from '@fractaldesign/icons/lucide';
	import { COMPONENT_DOCS, type PropRow } from './docs-data.js';

	interface Props {
		name: string | undefined;
	}

	let { name }: Props = $props();

	let copiedIndex = $state<number | null>(null);

	function buildStyleRows(
		specKey: ComponentName,
		defaults: Partial<Record<StylePropKey, string>> = {}
	): PropRow[] {
		const specProps = COMPONENT_SPEC[specKey].props as Record<string, readonly string[] | undefined>;
		const rows: PropRow[] = [];
		for (const key of Object.keys(specProps) as StylePropKey[]) {
			const values = specProps[key];
			if (!values || values.length === 0) continue;
			const formatted = values.map((v) => (v === '' ? "''" : `'${v}'`)).join(' | ');
			rows.push({
				name: key,
				type: formatted,
				default: defaults[key]
			});
		}
		return rows;
	}

	const doc = $derived(name ? COMPONENT_DOCS[name] : undefined);
	const specKey = $derived(
		name && name in COMPONENT_SPEC ? (name as ComponentName) : undefined
	);
	const primaryRows = $derived<PropRow[]>(
		doc && specKey
			? [...buildStyleRows(specKey, doc.styleDefaults), ...doc.props]
			: doc?.props ?? []
	);

	async function copyCode(code: string, index: number) {
		try {
			await navigator.clipboard.writeText(code);
			copiedIndex = index;
			setTimeout(() => {
				if (copiedIndex === index) copiedIndex = null;
			}, 1500);
		} catch {
			// clipboard unavailable
		}
	}
</script>

{#snippet propTable(rows: PropRow[])}
	<div class="scroll-x outlined" data-shape="modern" data-text-size="text-sm">
		<table class="table wfull" data-table>
			<thead>
				<tr>
					<th scope="col" class="text-muted text-xs weight-600 px-md py-sm ta-l">Prop</th>
					<th scope="col" class="text-muted text-xs weight-600 px-md py-sm ta-l">Values / Type</th>
					<th scope="col" class="text-muted text-xs weight-600 px-md py-sm ta-l">Default</th>
				</tr>
			</thead>
			<tbody>
				{#each rows as row (row.name)}
					<tr>
						<td class="px-md py-sm font-mono text-xs weight-600 ta-l">
							{row.name}{#if row.required}<span class="text-danger" aria-label="required">*</span>{/if}
						</td>
						<td class="px-md py-sm font-mono text-xs text-secondary ta-l">{row.type}</td>
						<td class="px-md py-sm font-mono text-xs text-muted ta-l">{row.default ?? '—'}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/snippet}

{#if doc}
	<div class="box gap-lg pt-md bt-sub">
		<section class="box gap-sm" aria-label="Usage">
			<h3 class="weight-600 text-md">Usage</h3>
			{#each doc.snippets as snippet, index (snippet.title)}
				<div class="box paneled" data-shape="modern">
					<div class="row xbetween ycenter px-md py-xs bb-sub">
						<span class="text-muted text-xs">{snippet.title}</span>
						<Button
							variant="ghost"
							size="h-md"
							onclick={() => copyCode(snippet.code, index)}
							aria-label="Copy code"
						>
							<Icon icon={copiedIndex === index ? luCheck : luCopy} />
							<span class="text-xs">{copiedIndex === index ? 'Copied' : 'Copy'}</span>
						</Button>
					</div>
					<pre class="scroll-x pad-md font-mono text-xs ta-l"><code>{snippet.code}</code></pre>
				</div>
			{/each}
		</section>

		<section class="box gap-sm" aria-label="Props">
			<h3 class="weight-600 text-md">Props</h3>
			{@render propTable(primaryRows)}
			{#if doc.extendsHtml}
				<p class="text-muted text-xs">
					Also forwards native <code class="font-mono">{doc.extendsHtml}</code> (<code class="font-mono">...rest</code>).
				</p>
			{/if}

			{#if doc.subParts}
				{#each doc.subParts as part (part.title)}
					{@const partRows = part.specKey
						? [...buildStyleRows(part.specKey, part.styleDefaults), ...part.props]
						: part.props}
					<div class="box gap-xs pt-sm">
						<h4 class="weight-600 text-sm font-mono">{part.title}</h4>
						{@render propTable(partRows)}
					</div>
				{/each}
			{/if}
		</section>
	</div>
{/if}
