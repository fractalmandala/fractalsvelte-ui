<script lang="ts">
	interface Props {
		label: string;
		value: string;
	}

	let { label, value }: Props = $props();
</script>

<div class="row wrap ycenter gap-sm text-sm text-secondary">
	<span>{label}</span>
	<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">{value}</span>
</div>
