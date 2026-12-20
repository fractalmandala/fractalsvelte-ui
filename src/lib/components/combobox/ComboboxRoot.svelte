<script lang="ts">
	import {
		Combobox as BitsCombobox,
		type ComboboxMultipleRootProps as BitsComboboxMultipleRootProps,
		type ComboboxSingleRootProps as BitsComboboxSingleRootProps
	} from 'bits-ui';

	export type ComboboxRootProps = BitsComboboxSingleRootProps | BitsComboboxMultipleRootProps;

	let {
		value = $bindable(),
		open = $bindable(false),
		children,
		...restProps
	}: ComboboxRootProps = $props();
</script>

{#if restProps.type === 'single'}
	<BitsCombobox.Root
		{...(restProps as Omit<BitsComboboxSingleRootProps, 'value'>)}
		type="single"
		bind:open
		bind:value={
			() => (typeof value === 'string' ? value : ''),
			(next) => {
				value = next;
			}
		}
	>
		{@render children?.()}
	</BitsCombobox.Root>
{:else}
	<BitsCombobox.Root
		{...(restProps as Omit<BitsComboboxMultipleRootProps, 'value'>)}
		type="multiple"
		bind:open
		bind:value={
			() => (Array.isArray(value) ? value : []),
			(next) => {
				value = next;
			}
		}
	>
		{@render children?.()}
	</BitsCombobox.Root>
{/if}
