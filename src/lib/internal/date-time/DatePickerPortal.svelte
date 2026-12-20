<script lang="ts">
	import { DatePicker as BitsDatePicker, type DatePickerPortalProps as BitsDatePickerPortalProps } from 'bits-ui';

	export type DatePickerPortalProps = BitsDatePickerPortalProps;

	let { children, ...restProps }: DatePickerPortalProps = $props();
</script>

<BitsDatePicker.Portal {...restProps}>
	{@render children?.()}
</BitsDatePicker.Portal>
