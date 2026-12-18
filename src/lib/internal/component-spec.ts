import {
	GAPS,
	ORIENTATIONS,
	PADS,
	PLACEMENTS,
	SHAPES,
	SIDES,
	SIZES,
	SURFACES,
	TEXTCOLORS,
	TEXTSIZES,
	TONES,
	VARIANTS,
	type Gap,
	type Orientation,
	type Pad,
	type Placement,
	type Shape,
	type Side,
	type Size,
	type Surface,
	type TextColor,
	type TextSize,
	type Tone,
	type Variant
} from './types.js';

export interface StylePropMap {
	variant: Variant;
	size: Size;
	shape: Shape;
	surface: Surface;
	tone: Tone;
	gap: Gap;
	pad: Pad;
	textSize: TextSize;
	textColor: TextColor;
	orientation: Orientation;
	side: Side;
	placement: Placement;
}

export type StylePropKey = keyof StylePropMap;

export const STYLE_PROP_KEYS: readonly StylePropKey[] = [
	'variant',
	'size',
	'shape',
	'surface',
	'tone',
	'gap',
	'pad',
	'textSize',
	'textColor',
	'orientation',
	'side',
	'placement'
] as const;

const STYLE_PROP_KEY_SET = new Set<string>(STYLE_PROP_KEYS);

export type DemoKey = StylePropKey | 'usage' | 'states' | 'multiple' | 'ratio';

export type PropValueSpec = {
	readonly [K in StylePropKey]?: readonly StylePropMap[K][];
};

export interface ComponentSpecEntry {
	readonly props: PropValueSpec;
	readonly demos: readonly DemoKey[];
}

// Curated shape subsets
const BOX_SHAPES = ['rect', 'mincurved', 'modern', 'curved'] as const satisfies readonly Shape[];
const KEYCAP_SHAPES = ['rect', 'mincurved', 'modern'] as const satisfies readonly Shape[];

// Curated variant subsets
const BADGE_VARIANTS = [
	'neutral',
	'primary',
	'secondary',
	'themed',
	'outline',
	'info',
	'success',
	'warning',
	'danger'
] as const satisfies readonly Variant[];
const CHROME_VARIANTS = [
	'ghost',
	'outline',
	'secondary',
	'neutral',
	'primary',
	'themed'
] as const satisfies readonly Variant[];
const ACCORDION_VARIANTS = ['ghost', 'secondary', 'neutral', 'outline'] as const satisfies readonly Variant[];
const ICON_TRIGGER_VARIANTS = ['ghost', 'outline', 'secondary', 'neutral'] as const satisfies readonly Variant[];

// Curated surface subsets
const OVERLAY_SURFACES = ['overlayed', 'elevated', 'paneled', 'glass'] as const satisfies readonly Surface[];
const INLINE_PANEL_SURFACES = ['paneled', 'elevated', 'outlined', 'vacant', 'glass'] as const satisfies readonly Surface[];
const KEYCAP_SURFACES = ['paneled', 'elevated', 'outlined', 'glass'] as const satisfies readonly Surface[];
const COMMAND_SURFACES = ['overlayed', 'elevated', 'paneled', 'outlined', 'glass'] as const satisfies readonly Surface[];

// Curated size subsets (fractalstyler ladder: xs 12px · sm 16px · md 20px · bs 27px · lg 32px · xl 40px · 2xl 48px · 3xl 64px)
const CONTROL_SIZES = ['h-md', 'h-bs', 'h-lg', 'h-xl'] as const satisfies readonly Size[];
const ACCORDION_SIZES = ['h-bs', 'h-lg', 'h-xl'] as const satisfies readonly Size[];
const MENU_ITEM_SIZES = ['h-md', 'h-bs', 'h-lg'] as const satisfies readonly Size[];
const SMALL_CONTROL_SIZES = ['h-sm', 'h-md', 'h-bs', 'h-lg'] as const satisfies readonly Size[];
const PIN_SIZES = ['h-bs', 'h-lg', 'h-xl', 'h-2xl'] as const satisfies readonly Size[];
const AVATAR_SIZES = ['h-md', 'h-bs', 'h-lg', 'h-xl', 'h-2xl', 'h-3xl'] as const satisfies readonly Size[];
const SPINNER_SIZES = ['h-sm', 'h-md', 'h-bs', 'h-lg', 'h-xl', 'h-2xl'] as const satisfies readonly Size[];
const BAR_SIZES = ['h-xs', 'h-sm', 'h-md'] as const satisfies readonly Size[];

/**
 * Canonical source of truth for:
 * 1. Which styling props each component accepts (`props` keys)
 * 2. Which exact values of each prop it allows (`props[axis]` arrays)
 * 3. Which sections its demo page renders (`demos`)
 *
 * Editing any prop key or value list here automatically updates:
 * - the component's narrowed TypeScript `Props` type (`StylePropsFor<K>`)
 * - runtime prop resolution & validation (`resolveStyle`)
 * - the sections and values rendered on its demo page (`hasDemo` + `demoValues`)
 */
export const COMPONENT_SPEC = {
	// Core
	button: {
		props: {
			variant: VARIANTS,
			size: CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS,
			gap: GAPS
		},
		demos: ['variant', 'size', 'shape']
	},
	badge: {
		props: {
			variant: BADGE_VARIANTS,
			size: SMALL_CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['variant', 'size', 'shape']
	},
	card: {
		props: {
			surface: SURFACES,
			shape: BOX_SHAPES,
			pad: PADS,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape']
	},
	alert: {
		props: {
			tone: TONES,
			shape: BOX_SHAPES,
			pad: PADS,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['tone', 'shape']
	},
	avatar: {
		props: {
			size: AVATAR_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['size', 'shape']
	},
	kbd: {
		props: {
			size: SMALL_CONTROL_SIZES,
			shape: KEYCAP_SHAPES,
			surface: KEYCAP_SURFACES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'surface', 'size', 'shape']
	},
	separator: {
		props: {
			orientation: ORIENTATIONS
		},
		demos: ['orientation']
	},
	skeleton: {
		props: {
			size: SIZES,
			shape: SHAPES
		},
		demos: ['size', 'shape']
	},
	spinner: {
		props: {
			size: SPINNER_SIZES,
			textColor: TEXTCOLORS
		},
		demos: ['size']
	},
	progress: {
		props: {
			size: BAR_SIZES,
			shape: SHAPES
		},
		demos: ['usage', 'size', 'shape']
	},
	meter: {
		props: {
			size: BAR_SIZES,
			shape: SHAPES
		},
		demos: ['usage', 'size', 'shape']
	},
	'aspect-ratio': {
		props: {
			surface: INLINE_PANEL_SURFACES,
			shape: BOX_SHAPES
		},
		demos: ['ratio', 'surface', 'shape']
	},

	// Forms
	label: {
		props: {
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage']
	},
	input: {
		props: {
			size: CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['states', 'size', 'shape']
	},
	textarea: {
		props: {
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['states', 'shape']
	},
	field: {
		props: {
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage']
	},
	checkbox: {
		props: {
			size: SMALL_CONTROL_SIZES,
			shape: SHAPES,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['states', 'size', 'shape']
	},
	switch: {
		props: {
			size: SMALL_CONTROL_SIZES,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['states', 'size']
	},
	'radio-group': {
		props: {
			gap: GAPS,
			size: SMALL_CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape']
	},
	select: {
		props: {
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			surface: OVERLAY_SURFACES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape', 'surface']
	},
	slider: {
		props: {
			size: SMALL_CONTROL_SIZES
		},
		demos: ['usage', 'size']
	},
	toggle: {
		props: {
			variant: CHROME_VARIANTS,
			size: CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['states', 'variant', 'size', 'shape']
	},
	'toggle-group': {
		props: {
			gap: GAPS,
			variant: CHROME_VARIANTS,
			size: CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'variant', 'size', 'shape']
	},
	'rating-group': {
		props: {
			gap: GAPS,
			textSize: TEXTSIZES
		},
		demos: ['usage']
	},
	'pin-input': {
		props: {
			size: PIN_SIZES,
			shape: SHAPES,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape']
	},

	// Dates and times
	'date-field': {
		props: {
			gap: GAPS,
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape']
	},
	'date-range-field': {
		props: {
			gap: GAPS,
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape']
	},
	'time-field': {
		props: {
			gap: GAPS,
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape']
	},
	'time-range-field': {
		props: {
			gap: GAPS,
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape']
	},
	'date-picker': {
		props: {
			gap: GAPS,
			variant: ICON_TRIGGER_VARIANTS,
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			surface: OVERLAY_SURFACES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape', 'surface', 'variant']
	},
	'date-range-picker': {
		props: {
			gap: GAPS,
			variant: ICON_TRIGGER_VARIANTS,
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			surface: OVERLAY_SURFACES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape', 'surface', 'variant']
	},

	// Overlays
	dialog: {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape']
	},
	'alert-dialog': {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape']
	},
	sheet: {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			side: SIDES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['side', 'surface', 'shape']
	},
	popover: {
		props: {
			placement: PLACEMENTS,
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			pad: PADS,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['placement', 'surface', 'shape']
	},
	tooltip: {
		props: {
			placement: PLACEMENTS,
			surface: OVERLAY_SURFACES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['placement', 'surface', 'shape']
	},
	'dropdown-menu': {
		props: {
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			size: MENU_ITEM_SIZES,
			pad: PADS,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape', 'size']
	},
	'context-menu': {
		props: {
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			size: MENU_ITEM_SIZES,
			pad: PADS,
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape', 'size']
	},
	toast: {
		props: {
			tone: TONES,
			gap: GAPS,
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			pad: PADS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['tone', 'surface', 'shape']
	},

	// Disclosure
	tabs: {
		props: {
			gap: GAPS,
			surface: SURFACES,
			variant: CHROME_VARIANTS,
			size: CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'surface', 'variant', 'size', 'shape']
	},
	accordion: {
		props: {
			surface: SURFACES,
			variant: ACCORDION_VARIANTS,
			size: ACCORDION_SIZES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'multiple', 'surface', 'variant', 'size', 'shape']
	},
	collapsible: {
		props: {
			gap: GAPS,
			variant: CHROME_VARIANTS,
			size: CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'variant', 'size', 'shape']
	},

	// Navigation
	breadcrumb: {
		props: {
			gap: GAPS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage']
	},
	sidebar: {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: INLINE_PANEL_SURFACES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape']
	},
	pagination: {
		props: {
			gap: GAPS,
			variant: CHROME_VARIANTS,
			size: CONTROL_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'variant', 'size', 'shape']
	},
	menubar: {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: INLINE_PANEL_SURFACES,
			variant: CHROME_VARIANTS,
			size: MENU_ITEM_SIZES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'variant', 'size', 'shape']
	},
	'navigation-menu': {
		props: {
			gap: GAPS,
			surface: OVERLAY_SURFACES,
			variant: CHROME_VARIANTS,
			size: MENU_ITEM_SIZES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['variant', 'size', 'shape', 'surface']
	},
	toolbar: {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: INLINE_PANEL_SURFACES,
			shape: BOX_SHAPES,
			orientation: ORIENTATIONS
		},
		demos: ['usage', 'orientation', 'surface', 'variant', 'size', 'shape']
	},
	'toolbar-button': {
		props: {
			variant: CHROME_VARIANTS,
			size: MENU_ITEM_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['variant', 'size', 'shape']
	},
	'toolbar-group': {
		props: {
			gap: GAPS,
			variant: CHROME_VARIANTS,
			size: MENU_ITEM_SIZES,
			shape: SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['variant', 'size', 'shape']
	},
	'link-preview': {
		props: {
			surface: OVERLAY_SURFACES,
			shape: BOX_SHAPES,
			pad: PADS,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape']
	},
	command: {
		props: {
			surface: COMMAND_SURFACES,
			shape: BOX_SHAPES,
			size: MENU_ITEM_SIZES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'surface', 'shape', 'size']
	},

	// Data and layout
	table: {
		props: {
			surface: INLINE_PANEL_SURFACES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['surface', 'shape']
	},
	combobox: {
		props: {
			size: CONTROL_SIZES,
			shape: BOX_SHAPES,
			surface: OVERLAY_SURFACES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'size', 'shape', 'surface']
	},
	calendar: {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: INLINE_PANEL_SURFACES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'surface', 'shape']
	},
	'range-calendar': {
		props: {
			gap: GAPS,
			pad: PADS,
			surface: INLINE_PANEL_SURFACES,
			shape: BOX_SHAPES,
			textSize: TEXTSIZES,
			textColor: TEXTCOLORS
		},
		demos: ['usage', 'surface', 'shape']
	},
	'scroll-area': {
		props: {
			pad: PADS,
			surface: INLINE_PANEL_SURFACES,
			shape: BOX_SHAPES
		},
		demos: ['surface', 'shape']
	}
} as const satisfies Record<string, ComponentSpecEntry>;

export type ComponentName = keyof typeof COMPONENT_SPEC;

type SpecProps<K extends ComponentName> = (typeof COMPONENT_SPEC)[K]['props'];

/**
 * Narrowed TypeScript prop interface derived directly from `COMPONENT_SPEC[K].props`.
 * Each prop only accepts the exact subset of values listed in its array.
 */
export type StylePropsFor<K extends ComponentName> = {
	[P in keyof SpecProps<K>]?: SpecProps<K>[P] extends readonly (infer V)[] ? V : never;
};

function allowedList(name: ComponentName, axis: StylePropKey): readonly unknown[] | undefined {
	const propsMap = COMPONENT_SPEC[name].props as Record<string, readonly unknown[] | undefined>;
	return propsMap[axis];
}

/**
 * Resolves only the styling props and allowed values declared in `COMPONENT_SPEC[name].props`,
 * falling back to `defaults` (if allowed) or the first allowed value, and stripping all
 * style keys from `attrs`.
 */
export function resolveStyle<K extends ComponentName, R extends object>(
	name: K,
	input: R,
	defaults: Partial<StylePropMap> = {}
): { style: Partial<StylePropMap>; attrs: Omit<R, StylePropKey> } {
	const propsMap = COMPONENT_SPEC[name].props as Record<string, readonly unknown[] | undefined>;
	const record = input as Record<string, unknown>;
	const style: Record<string, unknown> = {};

	for (const key of Object.keys(propsMap) as StylePropKey[]) {
		const allowed = propsMap[key];
		if (!allowed || allowed.length === 0) continue;
		const passed = record[key];
		if (passed !== undefined && allowed.includes(passed)) {
			style[key] = passed;
		} else {
			const fallback = defaults[key];
			if (fallback !== undefined) {
				style[key] = allowed.includes(fallback) ? fallback : allowed[0];
			}
		}
	}

	const attrs: Record<string, unknown> = {};
	for (const key of Object.keys(record)) {
		if (!STYLE_PROP_KEY_SET.has(key)) {
			attrs[key] = record[key];
		}
	}

	return {
		style: style as Partial<StylePropMap>,
		attrs: attrs as Omit<R, StylePropKey>
	};
}

/**
 * Returns the exact allowed values for `axis` on component `name` (used by demos).
 */
export function demoValues<K extends ComponentName, A extends StylePropKey>(
	name: K,
	axis: A
): readonly StylePropMap[A][] {
	const list = allowedList(name, axis);
	if (list) return list as readonly StylePropMap[A][];
	if (name === 'toolbar') {
		const fallback = allowedList('toolbar-button', axis) ?? allowedList('toolbar-group', axis);
		if (fallback) return fallback as readonly StylePropMap[A][];
	}
	return [];
}

/**
 * Returns true if `key` is enabled in `COMPONENT_SPEC[name].demos`
 * and (when `key` is a style prop) has at least one allowed value in `props`.
 */
export function hasDemo<K extends ComponentName>(name: K, key: DemoKey): boolean {
	const entry = COMPONENT_SPEC[name];
	if (!(entry.demos as readonly string[]).includes(key)) return false;
	if (!STYLE_PROP_KEY_SET.has(key)) return true;
	return demoValues(name, key as StylePropKey).length > 0;
}

/**
 * Builds a single-axis prop bag for demos, clamped to the allowed values in `COMPONENT_SPEC`.
 */
export function axisProp<K extends ComponentName, A extends StylePropKey>(
	name: K,
	axis: A,
	value: StylePropMap[A]
): StylePropsFor<K> {
	const allowed = allowedList(name, axis);
	if (!allowed || allowed.length === 0) {
		return {} as StylePropsFor<K>;
	}
	const resolved = allowed.includes(value) ? value : allowed[0];
	return { [axis]: resolved } as unknown as StylePropsFor<K>;
}
