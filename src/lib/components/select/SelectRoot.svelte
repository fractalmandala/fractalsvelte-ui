<script lang="ts">
	import {
		Select as BitsSelect,
		type SelectMultipleRootProps as BitsSelectMultipleRootProps,
		type SelectSingleRootProps as BitsSelectSingleRootProps
	} from 'bits-ui';

	export type SelectRootProps = BitsSelectSingleRootProps | BitsSelectMultipleRootProps;

	let {
		value = $bindable(),
		open = $bindable(false),
		children,
		...restProps
	}: SelectRootProps = $props();
</script>

{#if restProps.type === 'single'}
	<BitsSelect.Root
		{...(restProps as Omit<BitsSelectSingleRootProps, 'value'>)}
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
	</BitsSelect.Root>
{:else}
	<BitsSelect.Root
		{...(restProps as Omit<BitsSelectMultipleRootProps, 'value'>)}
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
	</BitsSelect.Root>
{/if}
