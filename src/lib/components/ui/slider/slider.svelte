<script lang="ts">
	import { Slider as BitsSlider } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'slider'> {
		value?: number;
		min?: number;
		max?: number;
		step?: number;
		disabled?: boolean;
		label: string;
		class?: string;
	}

	let { value = $bindable(0), min = 0, max = 100, step = 1, disabled = false, label, class: className, ...rest }: Props =
		$props();

	const resolved = $derived(resolveStyle('slider', rest, { size: 'h-md' }));
	const s = $derived(resolved.style);
	const fraction = $derived(max === min ? 0 : (value - min) / (max - min));

	const channel = (name: string, n: number) => (node: HTMLElement) => {
		node.style.setProperty(name, String(n));
	};
</script>

<div class={['wfull', className]} {@attach channel('--range-value', fraction)}>
	<BitsSlider.Root
		type="single"
		bind:value
		{min}
		{max}
		{step}
		{disabled}
		aria-label={label}
		data-size={s.size}
		class="row ycenter wfull relative"
	>
		<span class="track wfull">
			<span class="fill"></span>
		</span>
		<BitsSlider.Thumb index={0} class="thumb" />
	</BitsSlider.Root>
</div>
