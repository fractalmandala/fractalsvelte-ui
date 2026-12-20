<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
</script>

<header class="page-header">
	<h1 class="page-title">@fractaldesign/fractalsvelte-ui</h1>
	<p class="page-desc text-secondary">
		Svelte 5 compound components powered by Bits UI headless primitives and styled strictly through
		Fractalstyler — zero library CSS, zero Tailwind, zero inline styles.
	</p>
</header>

<article class="page-content">
	<div class="grid-3 gap-bs">
		<section class="elevated modern box gap-sm pad-lg ta-l">
			<h2 class="card-title text-primary">Custom CSS</h2>
			<p class="card-desc text-secondary">
				Every dimension, fill, border, radius, and spring motion resolves from Fractalstyler's
				closed-world registry and shipped token defaults.
			</p>
		</section>

		<section class="elevated modern box gap-sm pad-lg ta-l">
			<h2 class="card-title text-primary">Bits UI Headless Core</h2>
			<p class="card-desc text-secondary">
				Focus trapping, scroll locking, keyboard navigation, ARIA wiring, and collision-aware
				floating behavior stay delegated to Bits UI v2.21.
			</p>
		</section>

		<section class="elevated modern box gap-sm pad-lg ta-l">
			<h2 class="card-title text-primary">Subpath Tree-Shaking</h2>
			<p class="card-desc text-secondary">
				Import compound namespaces from dedicated subpaths like <code>@fractaldesign/fractalsvelte-ui/button</code>
				or <code>@fractaldesign/fractalsvelte-ui/dialog</code>.
			</p>
		</section>
	</div>

	<section class="paneled modern box gap-md pad-lg ta-l">
		<h2 class="page-heading-lg text-primary">All 42 Components Ready for Inspection</h2>
		<p class="text-body text-secondary">
			Inspect the control and overlay archetypes across light/dark modes and all eight shipped
			Fractalstyler palettes using the header toggles.
		</p>
		<div class="row wrap gap-sm">
			<Button.Root href="/components/button" variant="primary">Explore Button</Button.Root>
			<Button.Root href="/components/dialog" variant="outline">Explore Dialog</Button.Root>
			<Button.Root href="/components/select" variant="outline">Explore Select</Button.Root>
			<Button.Root href="/components/date-picker" variant="outline">Explore Date Picker</Button.Root>
		</div>
	</section>
</article>
