import type { ClassValue } from 'svelte/elements';
import {
	defaultShape,
	defaultSize,
	type ControlShape,
	type Gap,
	type Pad,
	type Size,
	type TextColor,
	type TextSize,
	type Tone,
	type Variant
} from '../tokens.js';

export interface ButtonVisualProps {
	variant?: Variant;
	size?: Size;
	shape?: ControlShape;
	tone?: Tone;
	pad?: Pad;
	gap?: Gap;
	textSize?: TextSize;
	textColor?: TextColor;
	iconOnly?: boolean;
	pending?: boolean;
	class?: ClassValue;
}

export function buildButtonClasses(opts: {
	iconOnly?: boolean;
	pad?: Pad;
	gap?: Gap;
	textColor?: TextColor;
	class?: ClassValue;
}): ClassValue {
	const spacing = opts.iconOnly ? 'square shrink-0' : (opts.pad ?? 'px-md');
	const items: ClassValue[] = [
		'bare row ycenter xcenter select-none pointer focus-ring press weight-500',
		spacing,
		opts.gap ?? 'gap-sm'
	];
	if (opts.textColor) items.push(opts.textColor);
	if (opts.class) items.push(opts.class);
	return items;
}

export function buildButtonAttrs(opts: {
	variant?: Variant;
	size?: Size;
	shape?: ControlShape;
	tone?: Tone;
	textSize?: TextSize;
	pending?: boolean;
}) {
	return {
		'data-variant': opts.tone ? undefined : (opts.variant ?? 'primary'),
		'data-tone': opts.tone,
		'data-size': opts.size ?? defaultSize,
		'data-shape': opts.shape ?? defaultShape,
		'data-text-size': opts.textSize ?? 'text-md',
		'data-pending': opts.pending ? '' : undefined,
		'aria-busy': opts.pending ? ('true' as const) : undefined
	};
}
