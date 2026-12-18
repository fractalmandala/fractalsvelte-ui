import type { ComponentName, StylePropKey } from '#lib';

export interface PropRow {
	name: string;
	type: string;
	default?: string;
	required?: boolean;
}

export interface CodeSnippet {
	title: string;
	code: string;
}

export interface SubPartDoc {
	title: string;
	specKey?: ComponentName;
	styleDefaults?: Partial<Record<StylePropKey, string>>;
	props: PropRow[];
}

export interface ComponentDocEntry {
	styleDefaults: Partial<Record<StylePropKey, string>>;
	props: PropRow[];
	extendsHtml?: string;
	subParts?: SubPartDoc[];
	snippets: CodeSnippet[];
}

const PKG = '@fractaldesign/fractalsvelte-ui';

export const COMPONENT_DOCS: Record<string, ComponentDocEntry> = {
	// ── Core ───────────────────────────────────────────────────────────────
	button: {
		styleDefaults: {
			variant: "'primary'",
			size: "'h-lg'",
			shape: "'modern'",
			textSize: "'text-sm'",
			gap: "'gap-sm'"
		},
		props: [
			{ name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'" },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLButtonAttributes',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Button } from '${PKG}';
</script>

<Button onclick={() => console.log('clicked')}>Save changes</Button>
<Button variant="outline" size="h-md" shape="round">Cancel</Button>`
			}
		]
	},
	badge: {
		styleDefaults: {
			variant: "'neutral'",
			size: "'h-sm'",
			shape: "'round'",
			textSize: "'text-xs'"
		},
		props: [
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLSpanElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Badge } from '${PKG}';
</script>

<Badge variant="success">Active</Badge>
<Badge variant="outline" size="h-md" shape="mincurved">v2.0</Badge>`
			}
		]
	},
	card: {
		styleDefaults: {
			surface: "'elevated'",
			shape: "'modern'",
			pad: "'pad-lg'",
			gap: "'gap-md'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'title', type: 'string' },
			{ name: 'description', type: 'string' },
			{ name: 'footer', type: 'Snippet' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Button, Card } from '${PKG}';
</script>

<Card surface="elevated" shape="modern" title="Project" description="Workspace settings.">
	<p>Configure members and permissions.</p>
	{#snippet footer()}
		<Button variant="primary" size="h-md">Open</Button>
	{/snippet}
</Card>`
			}
		]
	},
	alert: {
		styleDefaults: {
			tone: "'neutral'",
			shape: "'modern'",
			pad: "'pad-md'",
			gap: "'gap-xs'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'title', type: 'string' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLDivElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Alert } from '${PKG}';
</script>

<Alert tone="warning" title="Unsaved changes">
	Save your work before leaving this page.
</Alert>`
			}
		]
	},
	avatar: {
		styleDefaults: {
			size: "'h-lg'",
			shape: "'round'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'fallback', type: 'string', required: true },
			{ name: 'src', type: 'string' },
			{ name: 'alt', type: 'string', default: "''" },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Avatar } from '${PKG}';
</script>

<Avatar src="/avatar.jpg" alt="Ada Lovelace" fallback="AL" size="h-xl" />
<Avatar fallback="GH" size="h-lg" shape="modern" />`
			}
		]
	},
	kbd: {
		styleDefaults: {
			size: "'h-sm'",
			shape: "'mincurved'",
			surface: "'paneled'",
			textSize: "'text-xs'"
		},
		props: [
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Kbd } from '${PKG}';
</script>

<Kbd>⌘</Kbd> <Kbd>K</Kbd>`
			}
		]
	},
	separator: {
		styleDefaults: {
			orientation: "'horizontal'"
		},
		props: [{ name: 'class', type: 'string' }],
		extendsHtml: 'HTMLAttributes<HTMLDivElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Separator } from '${PKG}';
</script>

<Separator />
<Separator orientation="vertical" />`
			}
		]
	},
	skeleton: {
		styleDefaults: {
			size: "'h-md'",
			shape: "'mincurved'"
		},
		props: [{ name: 'class', type: 'string' }],
		extendsHtml: 'HTMLAttributes<HTMLDivElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Skeleton } from '${PKG}';
</script>

<Skeleton size="h-md" />
<Skeleton size="h-lg" shape="round" />`
			}
		]
	},
	spinner: {
		styleDefaults: {
			size: "'h-md'"
		},
		props: [
			{ name: 'label', type: 'string', default: "'Loading'" },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLSpanElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Spinner } from '${PKG}';
</script>

<Spinner size="h-lg" label="Saving changes" />`
			}
		]
	},
	progress: {
		styleDefaults: {
			size: "'h-xs'",
			shape: "'round'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'number', default: '0' },
			{ name: 'max', type: 'number', default: '100' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLProgressAttributes',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Progress } from '${PKG}';
</script>

<Progress value={65} max={100} size="h-sm" label="Upload progress" />`
			}
		]
	},
	meter: {
		styleDefaults: {
			size: "'h-xs'",
			shape: "'round'"
		},
		props: [
			{ name: 'value', type: 'number', required: true },
			{ name: 'label', type: 'string', required: true },
			{ name: 'min', type: 'number', default: '0' },
			{ name: 'max', type: 'number', default: '100' },
			{ name: 'low', type: 'number' },
			{ name: 'high', type: 'number' },
			{ name: 'optimum', type: 'number' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Meter } from '${PKG}';
</script>

<Meter value={72} low={25} high={80} optimum={20} label="Disk usage" />`
			}
		]
	},
	'aspect-ratio': {
		styleDefaults: {
			surface: "'outlined'",
			shape: "'mincurved'"
		},
		props: [
			{ name: 'ratio', type: "'16-9' | '4-3' | '1-1'", default: "'16-9'" },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLDivElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { AspectRatio } from '${PKG}';
</script>

<AspectRatio ratio="16-9" surface="elevated" shape="modern">
	<img src="/cover.jpg" alt="Cover" class="fit-cover wfull hfull" />
</AspectRatio>`
			}
		]
	},

	// ── Forms ──────────────────────────────────────────────────────────────
	label: {
		styleDefaults: {
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLLabelAttributes',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Input, Label } from '${PKG}';
</script>

<Label for="email">Email address</Label>
<Input id="email" type="email" placeholder="you@example.com" />`
			}
		]
	},
	input: {
		styleDefaults: {
			size: "'h-bs'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'value', type: 'string ($bindable)', default: "''" },
			{ name: 'invalid', type: 'boolean', default: 'false' },
			{ name: 'fieldClass', type: 'string' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: "Omit<HTMLInputAttributes, 'size'>",
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Input } from '${PKG}';

	let name = $state('');
</script>

<Input bind:value={name} size="h-lg" shape="modern" placeholder="Project name" />`
			}
		]
	},
	textarea: {
		styleDefaults: {
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'value', type: 'string ($bindable)', default: "''" },
			{ name: 'invalid', type: 'boolean', default: 'false' },
			{ name: 'fieldClass', type: 'string' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLTextareaAttributes',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Textarea } from '${PKG}';

	let bio = $state('');
</script>

<Textarea bind:value={bio} shape="modern" placeholder="Write a short bio…" />`
			}
		]
	},
	field: {
		styleDefaults: {
			gap: "'gap-sm'",
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'id', type: 'string', required: true },
			{ name: 'label', type: 'string', required: true },
			{ name: 'description', type: 'string' },
			{ name: 'error', type: 'string' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLDivElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Field, Input } from '${PKG}';

	let username = $state('');
</script>

<Field id="username" label="Username" description="Public handle shown on your profile.">
	<Input id="username" bind:value={username} />
</Field>`
			}
		]
	},
	checkbox: {
		styleDefaults: {
			size: "'h-md'",
			shape: "'mincurved'",
			gap: "'gap-sm'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'checked', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'label', type: 'string' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'id', type: 'string' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Checkbox } from '${PKG}';

	let accepted = $state(false);
</script>

<Checkbox bind:checked={accepted} label="Accept terms" size="h-md" />`
			}
		]
	},
	switch: {
		styleDefaults: {
			size: "'h-md'",
			gap: "'gap-sm'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'checked', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'label', type: 'string' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'id', type: 'string' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Switch } from '${PKG}';

	let notifications = $state(true);
</script>

<Switch bind:checked={notifications} label="Email notifications" size="h-md" />`
			}
		]
	},
	'radio-group': {
		styleDefaults: {
			gap: "'gap-sm'",
			size: "'h-md'",
			shape: "'round'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'RadioOption[]', required: true },
			{ name: 'name', type: 'string', required: true },
			{ name: 'value', type: 'string ($bindable)', default: "''" },
			{ name: 'label', type: 'string' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { RadioGroup } from '${PKG}';

	let plan = $state('pro');
	const items = [
		{ value: 'free', label: 'Free' },
		{ value: 'pro', label: 'Pro' },
		{ value: 'team', label: 'Team' }
	];
</script>

<RadioGroup {items} bind:value={plan} name="plan" label="Plan" />`
			}
		]
	},
	select: {
		styleDefaults: {
			size: "'h-bs'",
			shape: "'mincurved'",
			surface: "'overlayed'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'SelectOption[]', required: true },
			{ name: 'value', type: 'string ($bindable)', default: "''" },
			{ name: 'placeholder', type: 'string', default: "'Select…'" },
			{ name: 'name', type: 'string' },
			{ name: 'label', type: 'string' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Select } from '${PKG}';

	let fruit = $state('');
	const items = [
		{ value: 'apple', label: 'Apple' },
		{ value: 'pear', label: 'Pear' },
		{ value: 'fig', label: 'Fig' }
	];
</script>

<Select {items} bind:value={fruit} placeholder="Choose a fruit" size="h-lg" />`
			}
		]
	},
	slider: {
		styleDefaults: {
			size: "'h-md'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'number ($bindable)', default: '0' },
			{ name: 'min', type: 'number', default: '0' },
			{ name: 'max', type: 'number', default: '100' },
			{ name: 'step', type: 'number', default: '1' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Slider } from '${PKG}';

	let volume = $state(40);
</script>

<Slider bind:value={volume} min={0} max={100} size="h-md" label="Volume" />`
			}
		]
	},
	toggle: {
		styleDefaults: {
			variant: "'outline'",
			size: "'h-bs'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'pressed', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Toggle } from '${PKG}';

	let bold = $state(false);
</script>

<Toggle bind:pressed={bold} variant="outline" size="h-md">
	<strong>B</strong>
</Toggle>`
			}
		]
	},
	'toggle-group': {
		styleDefaults: {
			gap: "'gap-xs'",
			variant: "'outline'",
			size: "'h-bs'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'ToggleOption[]', required: true },
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'string | string[] ($bindable)' },
			{ name: 'multiple', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { ToggleGroup } from '${PKG}';

	let align = $state('left');
	const items = [
		{ value: 'left', label: 'Left' },
		{ value: 'center', label: 'Center' },
		{ value: 'right', label: 'Right' }
	];
</script>

<ToggleGroup {items} bind:value={align} label="Alignment" />`
			}
		]
	},
	'rating-group': {
		styleDefaults: {
			gap: "'gap-xs'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'number ($bindable)', default: '0' },
			{ name: 'max', type: 'number', default: '5' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { RatingGroup } from '${PKG}';

	let rating = $state(3.5);
</script>

<RatingGroup bind:value={rating} max={5} label="Rating" />`
			}
		]
	},
	'pin-input': {
		styleDefaults: {
			size: "'h-lg'",
			shape: "'mincurved'",
			gap: "'gap-xs'",
			textSize: "'text-md'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'string ($bindable)', default: "''" },
			{ name: 'length', type: 'number', default: '4' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'onComplete', type: '(value: string) => void' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { PinInput } from '${PKG}';

	let code = $state('');
</script>

<PinInput bind:value={code} length={6} label="Verification code" onComplete={(v) => console.log(v)} />`
			}
		]
	},

	// ── Dates and times ────────────────────────────────────────────────────
	'date-field': {
		styleDefaults: {
			gap: "'gap-sm'",
			size: "'h-bs'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'DateValue ($bindable)' },
			{ name: 'placeholder', type: 'DateValue' },
			{ name: 'minValue', type: 'DateValue' },
			{ name: 'maxValue', type: 'DateValue' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { DateField } from '${PKG}';
	import { CalendarDate, type DateValue } from '@internationalized/date';

	let date = $state<DateValue | undefined>(new CalendarDate(2026, 12, 6));
</script>

<DateField bind:value={date} label="Start date" />`
			}
		]
	},
	'date-range-field': {
		styleDefaults: {
			gap: "'gap-sm'",
			size: "'h-bs'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'DateRange ($bindable)' },
			{ name: 'placeholder', type: 'DateValue' },
			{ name: 'minValue', type: 'DateValue' },
			{ name: 'maxValue', type: 'DateValue' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { DateRangeField } from '${PKG}';
	import type { DateRange } from 'bits-ui';

	let range = $state<DateRange | undefined>();
</script>

<DateRangeField bind:value={range} label="Trip dates" />`
			}
		]
	},
	'time-field': {
		styleDefaults: {
			gap: "'gap-sm'",
			size: "'h-bs'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'Time ($bindable)' },
			{ name: 'minValue', type: 'Time' },
			{ name: 'maxValue', type: 'Time' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { TimeField } from '${PKG}';
	import { Time } from '@internationalized/date';

	let time = $state<Time | undefined>(new Time(9, 30));
</script>

<TimeField bind:value={time} label="Meeting time" />`
			}
		]
	},
	'time-range-field': {
		styleDefaults: {
			gap: "'gap-sm'",
			size: "'h-bs'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'TimeRange<Time> ($bindable)' },
			{ name: 'minValue', type: 'Time' },
			{ name: 'maxValue', type: 'Time' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { TimeRangeField } from '${PKG}';
	import { Time } from '@internationalized/date';
	import type { TimeRange } from 'bits-ui';

	let range = $state<TimeRange<Time> | undefined>({
		start: new Time(9, 0),
		end: new Time(17, 0)
	});
</script>

<TimeRangeField bind:value={range} label="Working hours" />`
			}
		]
	},
	'date-picker': {
		styleDefaults: {
			gap: "'gap-sm'",
			variant: "'ghost'",
			size: "'h-bs'",
			shape: "'mincurved'",
			surface: "'overlayed'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'DateValue ($bindable)' },
			{ name: 'placeholder', type: 'DateValue' },
			{ name: 'minValue', type: 'DateValue' },
			{ name: 'maxValue', type: 'DateValue' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { DatePicker } from '${PKG}';
	import { CalendarDate, type DateValue } from '@internationalized/date';

	let date = $state<DateValue | undefined>(new CalendarDate(2026, 12, 6));
</script>

<DatePicker bind:value={date} label="Due date" surface="glass" />`
			}
		]
	},
	'date-range-picker': {
		styleDefaults: {
			gap: "'gap-sm'",
			variant: "'ghost'",
			size: "'h-bs'",
			shape: "'mincurved'",
			surface: "'overlayed'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'value', type: 'DateRange ($bindable)' },
			{ name: 'placeholder', type: 'DateValue' },
			{ name: 'minValue', type: 'DateValue' },
			{ name: 'maxValue', type: 'DateValue' },
			{ name: 'disabled', type: 'boolean', default: 'false' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { DateRangePicker } from '${PKG}';
	import type { DateRange } from 'bits-ui';

	let range = $state<DateRange | undefined>();
</script>

<DateRangePicker bind:value={range} label="Stay" surface="overlayed" />`
			}
		]
	},

	// ── Overlays ───────────────────────────────────────────────────────────
	dialog: {
		styleDefaults: {
			gap: "'gap-md'",
			pad: "'pad-lg'",
			surface: "'overlayed'",
			shape: "'modern'",
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'title', type: 'string', required: true },
			{ name: 'description', type: 'string' },
			{ name: 'open', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'trigger', type: 'Snippet<[{ onclick: () => void }]>' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: "Omit<HTMLDialogAttributes, 'open' | 'title'>",
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Button, Dialog } from '${PKG}';

	let open = $state(false);
</script>

<Dialog bind:open surface="glass" shape="modern" title="Rename project" description="Update the workspace name.">
	{#snippet trigger(props)}
		<Button {...props}>Open dialog</Button>
	{/snippet}
	<p>Dialog body content.</p>
</Dialog>`
			}
		]
	},
	'alert-dialog': {
		styleDefaults: {
			gap: "'gap-md'",
			pad: "'pad-lg'",
			surface: "'overlayed'",
			shape: "'modern'",
			textSize: "'text-sm'",
			textColor: "'text-secondary'"
		},
		props: [
			{ name: 'title', type: 'string', required: true },
			{ name: 'description', type: 'string', required: true },
			{ name: 'open', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'actionLabel', type: 'string', default: "'Continue'" },
			{ name: 'onAction', type: '() => void' },
			{ name: 'trigger', type: 'Snippet<[{ onclick: () => void }]>' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: "Omit<HTMLDialogAttributes, 'open' | 'title'>",
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { AlertDialog, Button } from '${PKG}';
</script>

<AlertDialog
	title="Delete project?"
	description="This action cannot be undone."
	actionLabel="Delete"
	onAction={() => console.log('deleted')}
>
	{#snippet trigger(props)}
		<Button {...props} variant="danger">Delete</Button>
	{/snippet}
</AlertDialog>`
			}
		]
	},
	sheet: {
		styleDefaults: {
			gap: "'gap-md'",
			pad: "'pad-lg'",
			surface: "'overlayed'",
			shape: "'rect'",
			side: "'right'",
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'title', type: 'string', required: true },
			{ name: 'description', type: 'string' },
			{ name: 'open', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'trigger', type: 'Snippet<[{ onclick: () => void }]>' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: "Omit<HTMLDialogAttributes, 'open' | 'title'>",
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Button, Sheet } from '${PKG}';
</script>

<Sheet side="right" surface="overlayed" title="Filters" description="Narrow your results.">
	{#snippet trigger(props)}
		<Button {...props} variant="outline">Filters</Button>
	{/snippet}
	<p>Filter controls go here.</p>
</Sheet>`
			}
		]
	},
	popover: {
		styleDefaults: {
			placement: "'bottom'",
			surface: "'overlayed'",
			shape: "'mincurved'",
			pad: "'pad-md'",
			gap: "'gap-xs'",
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'trigger', type: 'Snippet<[Record<string, unknown>]>', required: true },
			{ name: 'open', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'title', type: 'string' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Button, Popover } from '${PKG}';
</script>

<Popover placement="bottom-start" surface="glass" title="Share link">
	{#snippet trigger(props)}
		<Button {...props} variant="secondary">Share</Button>
	{/snippet}
	<p>Anyone with this link can view the document.</p>
</Popover>`
			}
		]
	},
	tooltip: {
		styleDefaults: {
			placement: "'top'",
			surface: "'overlayed'",
			shape: "'mincurved'",
			textSize: "'text-xs'"
		},
		props: [
			{ name: 'text', type: 'string', required: true },
			{ name: 'trigger', type: 'Snippet<[Record<string, unknown>]>', required: true },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Button, Tooltip } from '${PKG}';
</script>

<Tooltip text="Save document (⌘S)" placement="top">
	{#snippet trigger(props)}
		<Button {...props}>Save</Button>
	{/snippet}
</Tooltip>`
			}
		]
	},
	'dropdown-menu': {
		styleDefaults: {
			surface: "'overlayed'",
			shape: "'mincurved'",
			size: "'h-md'",
			pad: "'pad-xs'",
			gap: "'gap-xs'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'MenuItem[]', required: true },
			{ name: 'trigger', type: 'Snippet<[Record<string, unknown>]>', required: true },
			{ name: 'menuLabel', type: 'string' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Button, DropdownMenu } from '${PKG}';

	const items = [
		{ label: 'Rename', onSelect: () => console.log('rename') },
		{ label: 'Duplicate', onSelect: () => console.log('duplicate') },
		{ label: 'Delete', destructive: true }
	];
</script>

<DropdownMenu {items} menuLabel="Document">
	{#snippet trigger(props)}
		<Button {...props} variant="outline">Actions</Button>
	{/snippet}
</DropdownMenu>`
			}
		]
	},
	'context-menu': {
		styleDefaults: {
			surface: "'overlayed'",
			shape: "'mincurved'",
			size: "'h-md'",
			pad: "'pad-xs'",
			gap: "'gap-xs'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'MenuItem[]', required: true },
			{ name: 'children', type: 'Snippet', required: true },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { ContextMenu } from '${PKG}';

	const items = [
		{ label: 'Copy', onSelect: () => console.log('copy') },
		{ label: 'Clear', destructive: true }
	];
</script>

<ContextMenu {items}>
	<span>Right-click this area</span>
</ContextMenu>`
			}
		]
	},
	toast: {
		styleDefaults: {
			gap: "'gap-sm'",
			surface: "'overlayed'",
			shape: "'mincurved'",
			pad: "'pad-md'",
			textSize: "'text-sm'"
		},
		props: [{ name: 'class', type: 'string' }],
		subParts: [
			{
				title: 'toasts.show(item, duration?)',
				props: [
					{ name: 'title', type: 'string', required: true },
					{ name: 'tone', type: "'neutral' | 'info' | 'success' | 'warning' | 'danger'", required: true },
					{ name: 'description', type: 'string' },
					{ name: 'surface', type: 'Surface (per-toast override)' },
					{ name: 'shape', type: 'Shape (per-toast override)' }
				]
			}
		],
		snippets: [
			{
				title: 'Mount once in +layout.svelte and trigger anywhere',
				code: `<script lang="ts">
	import { Button, Toaster, toasts } from '${PKG}';
</script>

<Button onclick={() => toasts.show({ title: 'Saved', description: 'Changes stored.', tone: 'success' })}>
	Save
</Button>

<Toaster />`
			}
		]
	},

	// ── Disclosure ─────────────────────────────────────────────────────────
	tabs: {
		styleDefaults: {
			gap: "'gap-md'",
			surface: "'paneled'",
			variant: "'ghost'",
			size: "'h-md'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'TabItem[]', required: true },
			{ name: 'value', type: 'string ($bindable)', default: "items[0]?.value ?? ''" },
			{ name: 'label', type: 'string' },
			{ name: 'children', type: 'Snippet<[string]>' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Tabs } from '${PKG}';

	const items = [
		{ value: 'overview', label: 'Overview' },
		{ value: 'usage', label: 'Usage' }
	];
	let value = $state('overview');
</script>

<Tabs {items} bind:value label="Sections">
	{#snippet children(tab)}
		<p>Content for {tab}.</p>
	{/snippet}
</Tabs>`
			}
		]
	},
	accordion: {
		styleDefaults: {
			surface: "'outlined'",
			variant: "'ghost'",
			size: "'h-lg'",
			shape: "'modern'",
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'items', type: 'AccordionEntry[]', required: true },
			{ name: 'value', type: 'string | string[] ($bindable)' },
			{ name: 'multiple', type: 'boolean', default: 'false' },
			{ name: 'children', type: 'Snippet<[string]>' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: "Omit<HTMLAttributes<HTMLDivElement>, 'children'>",
		snippets: [
			{
				title: 'Single (default) and multiple',
				code: `<script lang="ts">
	import { Accordion } from '${PKG}';

	let open = $state('one');
	const items = [
		{ value: 'one', title: 'What is fractalstyler?' },
		{ value: 'two', title: 'Is it accessible?' }
	];
</script>

<Accordion {items} bind:value={open} surface="outlined" shape="modern">
	{#snippet children(item)}
		<p>Answer for {item}.</p>
	{/snippet}
</Accordion>

<!-- Allow multiple sections open simultaneously -->
<Accordion {items} multiple>
	{#snippet children(item)}
		<p>Answer for {item}.</p>
	{/snippet}
</Accordion>`
			}
		]
	},
	collapsible: {
		styleDefaults: {
			gap: "'gap-sm'",
			variant: "'outline'",
			size: "'h-md'",
			shape: "'mincurved'",
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'open', type: 'boolean ($bindable)', default: 'false' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Collapsible } from '${PKG}';

	let open = $state(false);
</script>

<Collapsible bind:open label={open ? 'Hide details' : 'Show details'}>
	<p>Expandable details appear in-flow here.</p>
</Collapsible>`
			}
		]
	},

	// ── Navigation ─────────────────────────────────────────────────────────
	breadcrumb: {
		styleDefaults: {
			gap: "'gap-xs'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'Crumb[]', required: true },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Breadcrumb } from '${PKG}';
</script>

<Breadcrumb
	items={[
		{ label: 'Home', href: '/' },
		{ label: 'Components', href: '/components/button' },
		{ label: 'Breadcrumb' }
	]}
/>`
			}
		]
	},
	sidebar: {
		styleDefaults: {
			gap: "'gap-md'",
			pad: "'pad-md'",
			surface: "'paneled'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'groups', type: 'SidebarGroup[]', required: true },
			{ name: 'current', type: 'string' },
			{ name: 'title', type: 'string', default: "'Menu'" },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Sidebar } from '${PKG}';

	const groups = [
		{
			label: 'Guide',
			links: [
				{ label: 'Introduction', href: '/' },
				{ label: 'Buttons', href: '/components/button' }
			]
		}
	];
</script>

<Sidebar {groups} current="/components/button" surface="paneled" />`
			}
		]
	},
	pagination: {
		styleDefaults: {
			gap: "'gap-xs'",
			variant: "'ghost'",
			size: "'h-md'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'count', type: 'number', required: true },
			{ name: 'perPage', type: 'number', default: '10' },
			{ name: 'page', type: 'number ($bindable)', default: '1' },
			{ name: 'label', type: 'string', default: "'Pagination'" },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Pagination } from '${PKG}';

	let page = $state(1);
</script>

<Pagination count={100} perPage={10} bind:page />`
			}
		]
	},
	menubar: {
		styleDefaults: {
			gap: "'gap-xs'",
			pad: "'pad-xs'",
			surface: "'paneled'",
			variant: "'ghost'",
			size: "'h-md'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'menus', type: 'MenubarMenu[]', required: true },
			{ name: 'label', type: 'string', default: "'Application'" },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Menubar } from '${PKG}';

	const menus = [
		{ label: 'File', items: [{ label: 'New' }, { label: 'Open…' }] },
		{ label: 'Edit', items: [{ label: 'Undo' }, { label: 'Redo' }] }
	];
</script>

<Menubar {menus} />`
			}
		]
	},
	'navigation-menu': {
		styleDefaults: {
			gap: "'gap-xs'",
			surface: "'overlayed'",
			variant: "'ghost'",
			size: "'h-md'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'sections', type: 'NavSection[]', required: true },
			{ name: 'label', type: 'string', default: "'Main'" },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { NavigationMenu } from '${PKG}';

	const sections = [
		{
			label: 'Products',
			links: [{ label: 'Components', href: '/components/button', description: 'UI building blocks' }]
		},
		{ label: 'Docs', href: '/components/tabs' }
	];
</script>

<NavigationMenu {sections} />`
			}
		]
	},
	toolbar: {
		styleDefaults: {
			gap: "'gap-xs'",
			pad: "'pad-xs'",
			surface: "'paneled'",
			shape: "'mincurved'",
			orientation: "'horizontal'"
		},
		props: [
			{ name: 'label', type: 'string', required: true },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		subParts: [
			{
				title: 'ToolbarButton',
				specKey: 'toolbar-button',
				styleDefaults: {
					variant: "'ghost'",
					size: "'h-md'",
					shape: "'mincurved'",
					textSize: "'text-sm'"
				},
				props: [
					{ name: 'onclick', type: '(event: MouseEvent) => void' },
					{ name: 'disabled', type: 'boolean', default: 'false' },
					{ name: 'children', type: 'Snippet' },
					{ name: 'class', type: 'string' }
				]
			},
			{
				title: 'ToolbarGroup',
				specKey: 'toolbar-group',
				styleDefaults: {
					gap: "'gap-xs'",
					variant: "'outline'",
					size: "'h-md'",
					shape: "'mincurved'",
					textSize: "'text-sm'"
				},
				props: [
					{ name: 'items', type: 'ToolbarGroupItem[]', required: true },
					{ name: 'label', type: 'string', required: true },
					{ name: 'value', type: 'string ($bindable)', default: "''" },
					{ name: 'class', type: 'string' }
				]
			}
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Toolbar, ToolbarButton, ToolbarGroup } from '${PKG}';

	let align = $state('left');
	const items = [
		{ value: 'left', label: 'Left' },
		{ value: 'center', label: 'Center' },
		{ value: 'right', label: 'Right' }
	];
</script>

<Toolbar label="Editor tools">
	<ToolbarButton onclick={() => console.log('save')}>Save</ToolbarButton>
	<ToolbarGroup {items} bind:value={align} label="Alignment" />
</Toolbar>`
			}
		]
	},
	'link-preview': {
		styleDefaults: {
			surface: "'overlayed'",
			shape: "'mincurved'",
			pad: "'pad-md'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'href', type: 'string', required: true },
			{ name: 'children', type: 'Snippet', required: true },
			{ name: 'preview', type: 'Snippet', required: true },
			{ name: 'openDelay', type: 'number', default: '400' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { LinkPreview } from '${PKG}';
</script>

<LinkPreview href="/components/button" surface="glass">
	{#snippet children()}Button docs{/snippet}
	{#snippet preview()}
		<strong>Button</strong> — interactive action control.
	{/snippet}
</LinkPreview>`
			}
		]
	},
	command: {
		styleDefaults: {
			surface: "'overlayed'",
			shape: "'mincurved'",
			size: "'h-md'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'groups', type: 'CommandGroup[]', required: true },
			{ name: 'placeholder', type: 'string', default: "'Type a command…'" },
			{ name: 'emptyText', type: 'string', default: "'No results found.'" },
			{ name: 'label', type: 'string', default: "'Command menu'" },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Command } from '${PKG}';

	const groups = [
		{
			heading: 'Actions',
			items: [
				{ value: 'new', label: 'New file', onSelect: () => console.log('new') },
				{ value: 'theme', label: 'Toggle theme', keywords: ['dark', 'light'] }
			]
		}
	];
</script>

<Command {groups} />`
			}
		]
	},

	// ── Data and layout ────────────────────────────────────────────────────
	table: {
		styleDefaults: {
			surface: "'outlined'",
			shape: "'mincurved'",
			textSize: "'text-sm'",
			textColor: "'text-primary'"
		},
		props: [
			{ name: 'columns', type: 'TableColumn[]', required: true },
			{ name: 'rows', type: 'Record<string, string | number>[]', required: true },
			{ name: 'caption', type: 'string' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLDivElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Table } from '${PKG}';

	const columns = [
		{ key: 'name', label: 'Name' },
		{ key: 'role', label: 'Role' },
		{ key: 'projects', label: 'Projects', align: 'end' as const }
	];
	const rows = [
		{ name: 'Ada Lovelace', role: 'Engineer', projects: 4 },
		{ name: 'Grace Hopper', role: 'Admiral', projects: 12 }
	];
</script>

<Table {columns} {rows} caption="Team members" />`
			}
		]
	},
	combobox: {
		styleDefaults: {
			size: "'h-bs'",
			shape: "'mincurved'",
			surface: "'overlayed'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'items', type: 'ComboboxOption[]', required: true },
			{ name: 'value', type: 'string ($bindable)', default: "''" },
			{ name: 'placeholder', type: 'string', default: "'Search…'" },
			{ name: 'label', type: 'string' },
			{ name: 'emptyText', type: 'string', default: "'No results'" },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Combobox } from '${PKG}';

	let fruit = $state('');
	const items = [
		{ value: 'apple', label: 'Apple' },
		{ value: 'banana', label: 'Banana' },
		{ value: 'cherry', label: 'Cherry' }
	];
</script>

<Combobox {items} bind:value={fruit} label="Fruit" placeholder="Search fruit…" />`
			}
		]
	},
	calendar: {
		styleDefaults: {
			gap: "'gap-sm'",
			pad: "'pad-md'",
			surface: "'paneled'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'value', type: 'DateValue ($bindable)' },
			{ name: 'placeholder', type: 'DateValue' },
			{ name: 'minValue', type: 'DateValue' },
			{ name: 'maxValue', type: 'DateValue' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { Calendar } from '${PKG}';
	import { CalendarDate, type DateValue } from '@internationalized/date';

	let date = $state<DateValue | undefined>(new CalendarDate(2026, 12, 6));
</script>

<Calendar bind:value={date} surface="paneled" />`
			}
		]
	},
	'range-calendar': {
		styleDefaults: {
			gap: "'gap-sm'",
			pad: "'pad-md'",
			surface: "'paneled'",
			shape: "'mincurved'",
			textSize: "'text-sm'"
		},
		props: [
			{ name: 'value', type: 'DateRange ($bindable)' },
			{ name: 'placeholder', type: 'DateValue' },
			{ name: 'minValue', type: 'DateValue' },
			{ name: 'maxValue', type: 'DateValue' },
			{ name: 'class', type: 'string' }
		],
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { RangeCalendar } from '${PKG}';
	import type { DateRange } from 'bits-ui';

	let range = $state<DateRange | undefined>();
</script>

<RangeCalendar bind:value={range} surface="paneled" />`
			}
		]
	},
	'scroll-area': {
		styleDefaults: {
			pad: "'pad-md'",
			surface: "'outlined'",
			shape: "'mincurved'"
		},
		props: [
			{ name: 'label', type: 'string' },
			{ name: 'children', type: 'Snippet' },
			{ name: 'class', type: 'string' }
		],
		extendsHtml: 'HTMLAttributes<HTMLDivElement>',
		snippets: [
			{
				title: 'Basic usage',
				code: `<script lang="ts">
	import { ScrollArea } from '${PKG}';
</script>

<ScrollArea surface="outlined" shape="modern" label="Activity log">
	<ul class="box gap-xs">
		<li>Item 1</li>
		<li>Item 2</li>
	</ul>
</ScrollArea>`
			}
		]
	}
};
