<script lang="ts">
	import { TimeField as BitsTimeField, type TimeFieldRootProps as BitsTimeFieldRootProps, type TimeValue } from 'bits-ui';

	export type TimeFieldRootProps = BitsTimeFieldRootProps<TimeValue>;

	let {
		value = $bindable(),
		placeholder = $bindable(),
		children,
		...restProps
	}: TimeFieldRootProps = $props();
</script>

<BitsTimeField.Root bind:value bind:placeholder {...restProps}>
	{@render children?.()}
</BitsTimeField.Root>
