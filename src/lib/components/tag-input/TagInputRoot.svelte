<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luX } from '@fractaldesign/icons/lucide';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, InlineSurface, Size, TextColor, TextSize, Tone } from '../../tokens.js';

	export interface TagInputRootProps
		extends Omit<
			HTMLInputAttributes,
			| 'class'
			| 'value'
			| 'size'
			| 'list'
			| 'multiple'
			| 'disabled'
			| 'placeholder'
			| 'onkeydown'
			| 'onpaste'
			| 'onblur'
		> {
		value?: string[];
		placeholder?: string;
		disabled?: boolean;
		max?: number;
		allowDuplicates?: boolean;
		tone?: Tone;
		size?: Size;
		shape?: ControlShape;
		surface?: InlineSurface;
		textSize?: TextSize;
		textColor?: TextColor;
		tagTextSize?: TextSize;
		invalid?: boolean;
		fieldClass?: ClassValue;
		tagClass?: ClassValue;
		onkeydown?: HTMLInputAttributes['onkeydown'];
		onpaste?: HTMLInputAttributes['onpaste'];
		onblur?: HTMLInputAttributes['onblur'];
		ref?: HTMLInputElement | null;
		class?: ClassValue;
	}

	let {
		value = $bindable<string[]>([]),
		placeholder = 'Add a tag',
		disabled = false,
		max,
		allowDuplicates = false,
		tone,
		size = 'h-lg',
		shape = 'mincurved',
		surface,
		textSize = 'text-sm',
		textColor = 'text-primary',
		tagTextSize = 'text-xs',
		invalid = false,
		fieldClass,
		tagClass,
		onkeydown,
		onpaste,
		onblur,
		ref = $bindable(null),
		class: className,
		...restProps
	}: TagInputRootProps = $props();

	let draft = $state('');
	let picked = $state<string | null>(null);
	let notice = $state('');

	function announce(message: string) {
		notice = notice === message ? `${message} ` : message;
	}

	function normalize(raw: string): string {
		return raw.trim().replace(/\s+/g, ' ');
	}

	function duplicateOf(tag: string): string | undefined {
		return value.find((item) => item.toLowerCase() === tag.toLowerCase());
	}

	function withinLimit(count: number): boolean {
		return max === undefined || value.length + count <= max;
	}

	function commitDraft() {
		if (disabled) return;
		const tag = normalize(draft);
		if (tag === '') return;
		const existing = duplicateOf(tag);
		if (existing !== undefined && !allowDuplicates) {
			draft = '';
			picked = existing;
			announce(`${existing} is already added`);
			return;
		}
		if (!withinLimit(1)) {
			announce('Tag limit reached');
			return;
		}
		value = [...value, tag];
		draft = '';
		picked = null;
		announce(`Added ${tag}`);
	}

	function addMany(tags: string[]) {
		const accepted: string[] = [];
		let rejectedDuplicate = false;
		let rejectedLimit = false;
		for (const raw of tags) {
			const tag = normalize(raw);
			if (tag === '') continue;
			const existing = duplicateOf(tag) ?? accepted.find((item) => item.toLowerCase() === tag.toLowerCase());
			if (existing !== undefined && !allowDuplicates) {
				rejectedDuplicate = true;
				continue;
			}
			if (!withinLimit(accepted.length + 1)) {
				rejectedLimit = true;
				continue;
			}
			accepted.push(tag);
		}
		if (accepted.length > 0) value = [...value, ...accepted];
		draft = '';
		picked = null;
		if (accepted.length > 0) announce(`Added ${accepted.length} tags`);
		else if (rejectedLimit) announce('Tag limit reached');
		else if (rejectedDuplicate) announce('Those tags are already added');
	}

	function removeTag(tag: string) {
		if (disabled) return;
		value = value.filter((item) => item !== tag);
		picked = null;
		announce(`Removed ${tag}`);
		ref?.focus();
	}

	function pickTag(tag: string | null) {
		picked = tag;
		if (tag !== null) announce(`${tag} selected. Press Backspace to remove it.`);
	}

	function movePick(delta: number) {
		if (picked === null) return;
		const index = value.indexOf(picked);
		const next = index + delta;
		if (next < 0) return;
		if (next >= value.length) {
			picked = null;
			return;
		}
		pickTag(value[next]);
	}

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLInputElement }) {
		onkeydown?.(event);
		if (event.defaultPrevented || disabled) return;
		const input = event.currentTarget;
		const atStart = input.selectionStart === 0 && input.selectionEnd === 0;
		if (event.key === 'Enter' || event.key === ',') {
			event.preventDefault();
			commitDraft();
			return;
		}
		if (event.key === 'Backspace' && draft === '' && atStart) {
			event.preventDefault();
			if (picked !== null) removeTag(picked);
			else if (value.length > 0) pickTag(value[value.length - 1]);
			return;
		}
		if (event.key === 'Delete' && picked !== null) {
			event.preventDefault();
			removeTag(picked);
			return;
		}
		if (event.key === 'ArrowLeft') {
			if (picked === null && atStart && value.length > 0) {
				event.preventDefault();
				pickTag(value[value.length - 1]);
			} else if (picked !== null) {
				event.preventDefault();
				movePick(-1);
			}
			return;
		}
		if (event.key === 'ArrowRight' && picked !== null) {
			event.preventDefault();
			movePick(1);
			return;
		}
		if (event.key === 'Escape' && picked !== null) {
			picked = null;
		}
	}

	function handlePaste(event: ClipboardEvent & { currentTarget: HTMLInputElement }) {
		onpaste?.(event);
		if (event.defaultPrevented || disabled) return;
		const text = event.clipboardData?.getData('text') ?? '';
		if (!/[,\n]/.test(text)) return;
		event.preventDefault();
		addMany(text.split(/[,\n]+/));
	}

	function handleBlur(event: FocusEvent & { currentTarget: HTMLInputElement }) {
		onblur?.(event);
		if (!event.defaultPrevented) {
			commitDraft();
			picked = null;
		}
	}
</script>

<label
	data-slot="tag-input"
	data-size={size}
	data-shape={shape}
	aria-disabled={disabled ? 'true' : undefined}
	class={[
		'field border bg-input row wrap ycenter gap-xs pad-xs min0 hgrow',
		surface,
		invalid ? 'is-invalid' : '',
		disabled ? 'disabled' : '',
		fieldClass,
		className
	]}
>
	{#each value as tag (tag)}
		<span
			data-slot="tag-input-tag"
			data-variant="neutral"
			data-tone={tone}
			data-shape={shape}
			data-text-size={tagTextSize}
			data-selected={picked === tag ? '' : undefined}
			class={['tag row ycenter gap-xs shrink-0', picked === tag ? 'border-strong' : '', tagClass]}
		>
			<button
				type="button"
				class="bare row ycenter pointer weight-500"
				aria-pressed={picked === tag}
				onmousedown={(event) => event.preventDefault()}
				onclick={() => (picked === tag ? (picked = null) : pickTag(tag))}
			>
				{tag}
			</button>
			<button
				type="button"
				class="tag-remove bare row xcenter ycenter pointer focus-ring mincurved"
				aria-label={`Remove ${tag}`}
				onmousedown={(event) => event.preventDefault()}
				onclick={() => removeTag(tag)}
			>
				<Icon icon={luX} size={11} />
			</button>
		</span>
	{/each}
	<input
		bind:this={ref}
		bind:value={draft}
		{...restProps}
		class={['input grow min0 wmin0', textColor, textSize]}
		placeholder={value.length > 0 ? '' : placeholder}
		{disabled}
		aria-invalid={invalid ? 'true' : undefined}
		onkeydown={handleKeydown}
		onpaste={handlePaste}
		onblur={handleBlur}
	/>
	<span class="sr-only" aria-live="polite">{notice}</span>
</label>
