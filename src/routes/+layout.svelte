<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import '@fractaldesign/fractalstyler/styles';
	import '#lib/styles/component-props.css';
	import { Button, Toaster } from '#lib';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const groups = [
		{ label: 'Core', items: ['button', 'badge', 'card', 'alert', 'avatar', 'kbd', 'separator', 'skeleton', 'spinner', 'progress', 'meter', 'aspect-ratio'] },
		{ label: 'Forms', items: ['label', 'input', 'textarea', 'field', 'checkbox', 'switch', 'radio-group', 'select', 'slider', 'toggle', 'toggle-group', 'rating-group', 'pin-input'] },
		{ label: 'Dates and times', items: ['date-field', 'date-range-field', 'time-field', 'time-range-field', 'date-picker', 'date-range-picker'] },
		{ label: 'Overlays', items: ['dialog', 'alert-dialog', 'sheet', 'popover', 'tooltip', 'dropdown-menu', 'context-menu', 'toast'] },
		{ label: 'Disclosure', items: ['tabs', 'accordion', 'collapsible'] },
		{ label: 'Navigation', items: ['breadcrumb', 'sidebar', 'pagination', 'menubar', 'navigation-menu', 'toolbar', 'link-preview', 'command'] },
		{ label: 'Data and layout', items: ['table', 'combobox', 'calendar', 'range-calendar', 'scroll-area'] }
	];

	let mode = $state<'light' | 'dark'>('light');

	$effect(() => {
		document.documentElement.dataset.mode = mode;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app-shell">
	<header class="app-header">
		<a class="logo-link text-lg" href="/">fractalsvelte-ui</a>
		<div class="row grow ycenter gap-bs"></div>
		<div class="row ycenter gap-bs">
			<nav class="header-nav">
				<a href="/components/button">Components</a>
			</nav>
			<Button variant="outline" size="h-md" onclick={() => (mode = mode === 'light' ? 'dark' : 'light')}>
				{mode === 'light' ? 'Dark' : 'Light'} mode
			</Button>
		</div>
	</header>
	<main class="app-main">
		<aside class="sidebar-left">
			{#each groups as group (group.label)}
				<nav class="nav-section" aria-label={group.label}>
					<span class="nav-header text-xs text-muted">{group.label}</span>
					<div class="box gap-xs">
						{#each group.items as item (item)}
							<a href={`/components/${item}`} class="nav-link text-sm">{item}</a>
						{/each}
					</div>
				</nav>
			{/each}
		</aside>
		<section class="main-section">
			{@render children()}
		</section>
		<aside class="sidebar-right"></aside>
	</main>
</div>

<Toaster />
