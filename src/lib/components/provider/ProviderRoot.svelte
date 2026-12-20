<script lang="ts">
	import { BitsConfig, Tooltip as BitsTooltip, type BitsConfigProps } from 'bits-ui';

	export interface ProviderRootProps extends BitsConfigProps {
		delayDuration?: number;
		skipDelayDuration?: number;
		disableHoverableContent?: boolean;
	}

	let {
		delayDuration = 300,
		skipDelayDuration = 300,
		disableHoverableContent = false,
		children,
		...restProps
	}: ProviderRootProps = $props();
</script>

<BitsConfig {...restProps}>
	<BitsTooltip.Provider {delayDuration} {skipDelayDuration} {disableHoverableContent}>
		{@render children?.()}
	</BitsTooltip.Provider>
</BitsConfig>
