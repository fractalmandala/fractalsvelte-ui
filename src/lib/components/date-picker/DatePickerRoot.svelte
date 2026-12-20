<script lang="ts">
	import { DatePicker as BitsDatePicker, type DatePickerRootProps as BitsDatePickerRootProps } from 'bits-ui';

	export type DatePickerRootProps = BitsDatePickerRootProps;

	let {
		value = $bindable(),
		placeholder = $bindable(),
		open = $bindable(false),
		children,
		...restProps
	}: DatePickerRootProps = $props();
</script>

<BitsDatePicker.Root bind:value bind:placeholder bind:open {...restProps}>
	{@render children?.()}
</BitsDatePicker.Root>
