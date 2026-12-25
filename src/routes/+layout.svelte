<script lang="ts">
	import '@fractaldesign/fractalstyler/styles';
	import { page } from '$app/state';
	import { Icon } from '@fractaldesign/icons';
	import { luMenu, luMoon, luSun } from '@fractaldesign/icons/lucide';
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Provider } from '@fractaldesign/fractalsvelte-ui/provider';
	import { onMount, type Snippet } from 'svelte';
	import './_workbench/temp.sass'
	import './_workbench/theme.css'
	import { route } from './_workbench/routes.svelte.js'

	interface Props {
		children: Snippet;
	}

	const THEMES = [
		'plain',
		'fractalsvelte',
		'aurora',
		'ocean',
		'ember',
		'rose',
		'lime',
		'amber',
		'mono'
	] as const;

	const NAV_GROUPS = [
		{
			label: 'Overview',
			items: [{ label: 'Architecture', href: '/' }]
		},
		{
			label: 'Wave 0 Archetypes',
			items: [
				{ label: 'Button', href: '/components/button' },
				{ label: 'Dialog', href: '/components/dialog' }
			]
		},
		{
			label: 'Wave 1 — Form & Layout',
			items: [
				{ label: 'Label', href: '/components/label' },
				{ label: 'Separator', href: '/components/separator' },
				{ label: 'Checkbox', href: '/components/checkbox' },
				{ label: 'Switch', href: '/components/switch' },
				{ label: 'Radio Group', href: '/components/radio-group' },
				{ label: 'Inline Edit', href: '/components/inline-edit' },
				{ label: 'Mention Input', href: '/components/mention-input' }
			]
		},
		{
			label: 'Wave 2 — Disclosure & Toggle',
			items: [
				{ label: 'Tabs', href: '/components/tabs' },
				{ label: 'Accordion', href: '/components/accordion' },
				{ label: 'Collapsible', href: '/components/collapsible' },
				{ label: 'Toggle', href: '/components/toggle' },
				{ label: 'Toggle Group', href: '/components/toggle-group' },
				{ label: 'Theme Switch', href: '/components/theme-switch' }
			]
		},
		{
			label: 'Wave 3 — Display & Value',
			items: [
				{ label: 'Avatar', href: '/components/avatar' },
				{ label: 'Aspect Ratio', href: '/components/aspect-ratio' },
				{ label: 'Progress', href: '/components/progress' },
				{ label: 'Meter', href: '/components/meter' },
				{ label: 'Slider', href: '/components/slider' },
				{ label: 'Rating Group', href: '/components/rating-group' },
				{ label: 'Scroll Area', href: '/components/scroll-area' }, { label: 'Image', href: '/components/image' }, { label: 'Table', href: '/components/table' },
				{ label: 'Tree', href: '/components/tree' },
				{ label: 'Carousel', href: '/components/carousel' },
				{ label: 'Video', href: '/components/video' },
				{ label: 'Waveform', href: '/components/waveform' },
				{ label: 'Waterfall', href: '/components/waterfall' },
				{ label: 'Canvas', href: '/components/canvas' },
				{ label: 'Before After', href: '/components/before-after' },
				{ label: 'Image Cropper', href: '/components/image-cropper' },
				{ label: 'Data Table', href: '/components/data-table' },
				{ label: 'Animated Counter', href: '/components/animated-counter' },
				{ label: 'Flow', href: '/components/flow' },
				{ label: 'Graphs', href: '/components/graphs' },
				{ label: 'Icon', href: '/components/icon' },
				{ label: 'Stamp', href: '/components/stamp' },
				{ label: 'Chat Bubble', href: '/components/chat-bubble' },
				{ label: 'Tag', href: '/components/tag' },
				{ label: 'Timeline', href: '/components/timeline' }
			]
		},
		{
			label: 'Wave 4 — Overlays & Popups',
			items: [
				{ label: 'Alert Dialog', href: '/components/alert-dialog' },
				{ label: 'Tooltip', href: '/components/tooltip' },
				{ label: 'Popover', href: '/components/popover' },
				{ label: 'Link Preview', href: '/components/link-preview' },
				{ label: 'Hover Card', href: '/components/hover-card' },
				{ label: 'Drawer', href: '/components/drawer' }
			]
		},
		{
			label: 'Wave 5 — Menus & Navigation',
			items: [
				{ label: 'Dropdown Menu', href: '/components/dropdown-menu' },
				{ label: 'Context Menu', href: '/components/context-menu' },
				{ label: 'Menubar', href: '/components/menubar' },
				{ label: 'Navigation Menu', href: '/components/navigation-menu' },
				{ label: 'Toolbar', href: '/components/toolbar' },
				{ label: 'Segmented Control', href: '/components/segmented-control' },
				{ label: 'Menu', href: '/components/menu' },
				{ label: 'Split Button', href: '/components/split-button' },
				{ label: 'App Shell', href: '/components/app-shell' },
				{ label: 'Header', href: '/components/header' },
				{ label: 'Top Nav', href: '/components/top-nav' },
				{ label: 'Side Nav', href: '/components/side-nav' },
				{ label: 'Bottom Nav', href: '/components/bottom-nav' },
				{ label: 'Mobile Nav', href: '/components/mobile-nav' },
				{ label: 'Breadcrumb', href: '/components/breadcrumb' }
			]
		},
		{
			label: 'Wave 6 — Selection & Input',
			items: [
				{ label: 'Select', href: '/components/select' },
				{ label: 'Combobox', href: '/components/combobox' },
				{ label: 'Command', href: '/components/command' },
				{ label: 'Pin Input', href: '/components/pin-input' },
				{ label: 'Pagination', href: '/components/pagination' },
				{ label: 'Listbox', href: '/components/listbox' },
				{ label: 'Chip Group', href: '/components/chip-group' }
			]
		},
		{
			label: 'Wave 7 — Dates & Times',
			items: [
				{ label: 'Calendar', href: '/components/calendar' },
				{ label: 'Range Calendar', href: '/components/range-calendar' },
				{ label: 'Date Field', href: '/components/date-field' },
				{ label: 'Date Range Field', href: '/components/date-range-field' },
				{ label: 'Date Picker', href: '/components/date-picker' },
				{ label: 'Date Range Picker', href: '/components/date-range-picker' },
				{ label: 'Time Field', href: '/components/time-field' },
				{ label: 'Time Range Field', href: '/components/time-range-field' }
			]
		},
		{
			label: 'Wave 8 — Surfaces, Inputs & Indicators',
			items: [
				{ label: 'Alert', href: '/components/alert' },
				{ label: 'Badge', href: '/components/badge' },
				{ label: 'Card', href: '/components/card' },
				{ label: 'Field', href: '/components/field' },
				{ label: 'Input', href: '/components/input' },
				{ label: 'Kbd', href: '/components/kbd' },
				{ label: 'Spinner', href: '/components/spinner' },
				{ label: 'Textarea', href: '/components/textarea' },
				{ label: 'Status', href: '/components/status' },
				{ label: 'Autocomplete', href: '/components/autocomplete' },
				{ label: 'Color Picker', href: '/components/color-picker' },
				{ label: 'Search Field', href: '/components/search-field' },
				{ label: 'Tag Input', href: '/components/tag-input' },
				{ label: 'File Upload', href: '/components/file-upload' },
				{ label: 'Number Field', href: '/components/number-field' },
				{ label: 'Password Field', href: '/components/password-field' },
				{ label: 'Phone Input', href: '/components/phone-input' },
				{ label: 'Toast', href: '/components/toast' },
				{ label: 'Skeleton', href: '/components/skeleton' },
				{ label: 'Copy Button', href: '/components/copy-button' },
				{ label: 'Notification Center', href: '/components/notification-center' },
				{ label: 'Shortcut Recorder', href: '/components/shortcut-recorder' },
				{ label: 'Banner', href: '/components/banner' },
				{ label: 'Fader', href: '/components/fader' },
				{ label: 'Range Slider', href: '/components/range-slider' },
				{ label: 'Rotary Dial', href: '/components/rotary-dial' },
				{ label: 'XY Pad', href: '/components/xypad' },
				{ label: 'Swipe Actions', href: '/components/swipe-actions' },
				{ label: 'Stepper', href: '/components/stepper' },
				{ label: 'Empty State', href: '/components/empty-state' }
			]
		},
		{
			label: 'Wave 9 — Layout Primitives',
			items: [
				{ label: 'Container', href: '/components/container' },
				{ label: 'Grid', href: '/components/grid' },
				{ label: 'Stack', href: '/components/stack' },
				{ label: 'Resizable', href: '/components/resizable' },
				{ label: 'Frame', href: '/components/frame' }
			]
		},
		{
			label: 'Wave 10 — Typography',
			items: [
				{ label: 'Heading', href: '/components/heading' },
				{ label: 'Text', href: '/components/text' },
				{ label: 'Code', href: '/components/code' },
				{ label: 'Blockquote', href: '/components/blockquote' },
				{ label: 'Text Morph', href: '/components/text-morph' },
				{ label: 'Text Reveal', href: '/components/text-reveal' },
				{ label: 'Text Shimmer', href: '/components/text-shimmer' },
				{ label: 'In View Title', href: '/components/in-view-title' }
			]
		}
	] as const;

	let { children }: Props = $props();
	let drawerOpen = $state(false);
	let mode = $state<'light' | 'dark'>('light');
	let currentTheme = $state<(typeof THEMES)[number]>('plain');
	const isActive = $derived(route.isSegmentAt(0, 'shellkit'))

	onMount(() => {
		document.documentElement.dataset.hydrated = 'yes';
		const savedMode = document.documentElement.dataset.mode;
		if (savedMode === 'light' || savedMode === 'dark') {
			mode = savedMode;
		}
		const savedTheme = document.documentElement.dataset.theme;
		if (savedTheme && THEMES.includes(savedTheme as (typeof THEMES)[number])) {
			currentTheme = savedTheme as (typeof THEMES)[number];
		}
	});

	function toggleMode() {
		mode = mode === 'light' ? 'dark' : 'light';
		document.documentElement.dataset.mode = mode;
		localStorage.setItem('fractalsvelte-ui-mode', mode);
	}

	function handleThemeChange(event: Event) {
		const next = (event.currentTarget as HTMLSelectElement).value as (typeof THEMES)[number];
		currentTheme = next;
		document.documentElement.dataset.theme = next;
		localStorage.setItem('fractalsvelte-ui-theme', next);
	}
</script>

<Provider.Root>
	<div class={['app-shell', drawerOpen && 'open']}>
		<header class="app-header bb-sub bg">
			<div class="row ycenter gap-sm">
				<Button.Root
					variant="ghost"
					size="h-lg"
					iconOnly
					class="md-hide"
					aria-label="Toggle navigation"
					onclick={() => (drawerOpen = !drawerOpen)}
				>
					<Icon icon={luMenu} />
				</Button.Root>
				<a class="logo-link row ycenter gap-sm weight-600 text-bs" href="/">fractalsvelte-ui</a>
			</div>

			<div class="row grow ycenter gap-bs"></div>

			<div class="row ycenter gap-sm">
				<label class="row ycenter gap-sm">
					<span class="text-sm text-secondary md-only">Theme</span>
					<select
						aria-label="Theme palette"
						class="border mincurved bg-input py-sm px-sm text-sm lh12 focus-ring pointer"
						value={currentTheme}
						onchange={handleThemeChange}
					>
						{#each THEMES as name (name)}
							<option value={name}>{name}</option>
						{/each}
					</select>
				</label>

				<Button.Root
					variant="outline"
					size="h-lg"
					iconOnly
					aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
					onclick={toggleMode}
				>
					{#if mode === 'light'}
						<Icon icon={luMoon} />
					{:else}
						<Icon icon={luSun} />
					{/if}
				</Button.Root>
			</div>
		</header>
		{#if isActive}
		<main class="app-main">
			<section class="main-section solo">
				{@render children()}
			</section>
		</main>
		{:else}
		<main class="app-main">
			{#if drawerOpen}
				<button
					type="button"
					class="fixed cover z-raised bg-scrim backdrop-blur md-hide border-none"
					aria-label="Close navigation"
					onclick={() => (drawerOpen = false)}
				></button>
			{/if}
			<aside class="sidebar-left br-sub pad-md">
				<div class="box gap-bs">
					{#each NAV_GROUPS as group (group.label)}
						<nav class="nav-section">
							<span class="nav-header text-muted tt-u">{group.label}</span>
							<div class="box gap-sm">
								{#each group.items as item (item.href)}
									<a
										class="nav-link block mincurved pad-sm focus-ring"
										href={item.href}
										aria-current={page.url.pathname === item.href ? 'page' : undefined}
										onclick={() => (drawerOpen = false)}
									>
										{item.label}
									</a>
								{/each}
							</div>
						</nav>
					{/each}
				</div>
			</aside>
			<section class="main-section min0">
				<div class="content-section narrow-full pt-lg pb-3xl min0">
					{@render children()}
				</div>
			</section>
			<aside class="sidebar-right pad-md">

			</aside>
		</main>
		{/if}
	</div>
</Provider.Root>
