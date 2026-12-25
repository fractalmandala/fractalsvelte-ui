<script lang="ts">
	import { PinInput } from '@fractaldesign/fractalsvelte-ui/pin-input';
	import { CONTROL_SHAPES, type Size } from '@fractaldesign/fractalsvelte-ui/tokens';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/pin-input/api.md?raw';
	import comments from '../../../lib/components/pin-input/comments.md?raw';
	import demos from '../../../lib/components/pin-input/demos.md?raw';

	const DEMO_SIZES: readonly Size[] = ['h-md', 'h-lg', 'h-xl'];

	let otpValue = $state('');
	let completedCode = $state('');
	let alphaCode = $state('');

	function sanitizeAlpha(raw: string): string {
		return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
	}
</script>

<header class="page-header">
	<h1 class="page-title">Pin Input</h1>
	<p class="page-desc text-secondary">
		Accessible one-time passcode and verification code entry built on synchronized character
		cells.
	</p>
</header>

<article class="page-content">
	<PreviewStage
		demo="otp-verification"
		demos={demos}
		title="OTP Verification"
		description="Six-digit numeric verification input calling onComplete as soon as all cells are filled."
		align="top"
	>
		<div class="box gap-md xcenter">
			<PinInput.Root
				bind:value={otpValue}
				maxlength={6}
				onComplete={(code) => (completedCode = code)}
				aria-label="Verification code"
			/>

			<div class="row ycenter wrap xcenter gap-sm text-sm text-secondary">
				<span>Status:</span>
				<span
					class="px-sm py-xs round text-xs font-mono"
					data-tone={otpValue.length === 6 ? 'success' : 'neutral'}
				>
					{otpValue.length === 6
						? `Verified code: ${completedCode || otpValue}`
						: `Waiting for digits (${otpValue.length}/6)`}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="sizes-and-shapes"
		demos={demos}
		title="Sizes & Shapes"
		description="Compare square cell heights (h-md to h-xl) and corner shapes (rect to round)."
		align="top"
	>
		<div class="box gap-lg xcenter">
			<div class="row wrap xcenter ycenter gap-lg">
				{#each DEMO_SIZES as size (size)}
					<div class="box gap-sm xcenter">
						<span class="text-xs font-mono text-secondary">{size}</span>
						<PinInput.Root {size} maxlength={4} value="48" />
					</div>
				{/each}
			</div>

			<div class="row wrap xcenter ycenter gap-lg">
				{#each CONTROL_SHAPES as shape (shape)}
					<div class="box gap-sm xcenter">
						<span class="text-xs font-mono text-secondary">{shape}</span>
						<PinInput.Root {shape} size="h-lg" maxlength={4} value="7" />
					</div>
				{/each}
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="alphanumeric"
		demos={demos}
		title="Alphanumeric Transform"
		description="Four-character alphanumeric code sanitizing lowercase or punctuated pastes to uppercase."
		align="top"
	>
		<div class="box gap-md xcenter">
			<PinInput.Root
				bind:value={alphaCode}
				maxlength={4}
				inputmode="text"
				pasteTransformer={sanitizeAlpha}
				onValueChange={(next) => (alphaCode = sanitizeAlpha(next))}
				aria-label="Invite code"
			/>

			<div class="row ycenter gap-sm text-xs font-mono text-secondary">
				<span>code:</span>
				<span class="px-sm py-xs round bg-panel border-subtle text-primary">
					{alphaCode || 'empty'}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="disabled"
		demos={demos}
		title="Disabled"
		description="Interactive entry contrasted with a locked disabled PIN input."
		align="top"
	>
		<div class="row wrap xcenter ycenter gap-xl">
			<div class="box gap-sm xcenter">
				<span class="text-xs text-secondary">Enabled</span>
				<PinInput.Root maxlength={4} value="12" />
			</div>

			<div class="box gap-sm xcenter">
				<span class="text-xs text-muted">Disabled</span>
				<PinInput.Root maxlength={4} value="4209" disabled />
			</div>
		</div>
	</PreviewStage>

	<ApiReference source={api} />

	<CommentsNotes source={comments} />
</article>
