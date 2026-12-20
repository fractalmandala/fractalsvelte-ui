<script lang="ts">
	import { DateField as BitsDateField, type DateFieldRootProps as BitsDateFieldRootProps } from 'bits-ui';

	export type DateFieldRootProps = BitsDateFieldRootProps;

	let {
		value = $bindable(),
		placeholder = $bindable(),
		children,
		...restProps
	}: DateFieldRootProps = $props();
</script>

<BitsDateField.Root bind:value bind:placeholder {...restProps}>
	{@render children?.()}
</BitsDateField.Root>
