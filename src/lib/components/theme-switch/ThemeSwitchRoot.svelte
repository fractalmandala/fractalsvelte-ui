<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { setThemeSwitchContext } from './context.js';
	import {
		DEFAULT_MODE_ATTRIBUTE,
		DEFAULT_MODE_STORAGE_KEY,
		DEFAULT_SYSTEM_MEDIA,
		isThemeMode,
		resolveMode,
		stepMode,
		THEME_MODES,
		type ThemeMode,
		type ThemeResolution
	} from './theme-switch-tokens.js';

	export interface ThemeSwitchRootProps {
		mode?: ThemeMode;
		order?: readonly ThemeMode[];
		attribute?: string;
		storageKey?: string;
		systemMedia?: string;
		target?: HTMLElement | null;
		persist?: boolean;
		sync?: boolean;
		restore?: boolean;
		disabled?: boolean;
		onModeChange?: (mode: ThemeMode, resolved: ThemeResolution) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		mode = $bindable('system'),
		order = THEME_MODES,
		attribute = DEFAULT_MODE_ATTRIBUTE,
		storageKey = DEFAULT_MODE_STORAGE_KEY,
		systemMedia = DEFAULT_SYSTEM_MEDIA,
		target = null,
		persist = true,
		sync = true,
		restore = false,
		disabled = false,
		onModeChange,
		ref = $bindable(null),
		class: className,
		children
	}: ThemeSwitchRootProps = $props();

	let prefersDark = $state(false);
	let announced = false;
	const optionNodes = new Map<ThemeMode, HTMLElement>();

	const ordered = $derived(order.length > 0 ? order : THEME_MODES);
	const resolved = $derived<ThemeResolution>(resolveMode(mode, prefersDark));

	function readStored(): string | null {
		try {
			return localStorage.getItem(storageKey);
		} catch {
			return null;
		}
	}

	function writeStored(next: ThemeMode) {
		try {
			localStorage.setItem(storageKey, next);
		} catch {
			return;
		}
	}

	function setMode(next: ThemeMode) {
		if (disabled) return;
		mode = next;
	}

	function cycle(step = 1) {
		if (disabled) return;
		mode = stepMode(ordered, mode, step);
	}

	function registerOption(value: ThemeMode, node: HTMLElement | null) {
		if (node) optionNodes.set(value, node);
		else optionNodes.delete(value);
	}

	function focusOption(value: ThemeMode) {
		optionNodes.get(value)?.focus();
	}

	setThemeSwitchContext({
		mode: () => mode,
		resolved: () => resolved,
		order: () => ordered,
		disabled: () => disabled,
		media: () => systemMedia,
		setMode,
		cycle,
		registerOption,
		focusOption
	});

	$effect(() => {
		const query = window.matchMedia(systemMedia);
		prefersDark = query.matches;
		const handle = (event: MediaQueryListEvent) => {
			prefersDark = event.matches;
		};
		query.addEventListener('change', handle);
		return () => query.removeEventListener('change', handle);
	});

	$effect(() => {
		const node = target ?? document.documentElement;
		node.setAttribute(attribute, resolved);
		if (persist) writeStored(mode);
		if (announced) untrack(() => onModeChange?.(mode, resolved));
		else announced = true;
	});

	onMount(() => {
		if (restore) {
			const stored = readStored();
			if (isThemeMode(stored) && ordered.includes(stored)) mode = stored;
		}
		if (!sync) return;
		const handle = (event: StorageEvent) => {
			if (event.key !== null && event.key !== storageKey) return;
			const next = event.newValue;
			if (isThemeMode(next) && ordered.includes(next)) mode = next;
		};
		window.addEventListener('storage', handle);
		return () => window.removeEventListener('storage', handle);
	});
</script>

<div bind:this={ref} data-slot="theme-switch-root" class={['contents', className]}>
	{@render children?.()}
</div>
