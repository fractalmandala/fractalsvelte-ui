<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { Icon } from '@fractaldesign/icons';
	import { luQuote } from '@fractaldesign/icons/lucide';
	import type { IconData } from '@fractaldesign/icons';
	import type { TextSize } from '../../tokens.js';

	export type BlockquoteAccent = 'theme' | 'theme-up' | 'theme-down';
	export type BlockquoteBorder =
		'border' | 'border-subtle' | 'border-strong' | 'border-dashed' | 'border-none';

	export interface BlockquoteRootProps
		extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> {
		quote?: string;
		author?: string;
		citation?: string;
		icon?: IconData | false;
		accent?: BlockquoteAccent;
		border?: BlockquoteBorder;
		textSize?: TextSize;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
		authorSnippet?: Snippet;
	}

	let {
		quote,
		author,
		citation,
		icon = luQuote,
		accent = 'theme',
		border = 'border-strong',
		textSize = 'text-md',
		ref = $bindable(null),
		class: className,
		children,
		authorSnippet,
		...restProps
	}: BlockquoteRootProps = $props();

	const RULES: Record<BlockquoteBorder, string> = {
		border: 'bl',
		'border-subtle': 'bl-sub',
		'border-strong': 'bl-str',
		'border-dashed': 'bl-dash',
		'border-none': ''
	};

	const ACCENTS: Record<BlockquoteAccent, string> = {
		theme: 'text-theme',
		'theme-up': 'text-theme-up',
		'theme-down': 'text-theme-down'
	};

	const ruleClass = $derived(RULES[border] ?? 'bl');
	const accentClass = $derived(ACCENTS[accent] ?? 'text-theme');
</script>

<blockquote
	bind:this={ref}
	data-slot="blockquote"
	data-border={border}
	data-accent={accent}
	data-text-size={textSize}
	class={['row', 'ytop', 'gap-md', 'pl-md', 'py-xs', 'min0', ruleClass, textSize, className]}
	{...restProps}
>
	{#if icon}
		<span class={['row', 'shrink-0', 'ytop', 'text-xl', accentClass]} aria-hidden="true">
			<Icon {icon} />
		</span>
	{/if}
	<div class="box gap-sm min0 grow wfull">
		{#if quote}
			<p class="text-lg text-primary lh15">{quote}</p>
		{/if}
		{#if children}
			<div class="text-bs text-primary lh16">{@render children()}</div>
		{/if}
		{#if author || citation || authorSnippet}
			<footer class="row wrap ycenter gap-xs text-sm">
				{#if authorSnippet}
					{@render authorSnippet()}
				{:else}
					{#if author}
						<span class="weight-600 text-primary">{author}</span>
					{/if}
					{#if citation}
						<cite class="text-muted">— {citation}</cite>
					{/if}
				{/if}
			</footer>
		{/if}
	</div>
</blockquote>
