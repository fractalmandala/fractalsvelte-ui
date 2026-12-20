<script lang="ts">
	interface Props {
		ns: any;
		segments: { part: string; value: string }[];
	}

	let { ns, segments }: Props = $props();
</script>

{#each segments as segment, index (segment.part + index)}
	<ns.Segment part={segment.part}>{segment.value}</ns.Segment>
{/each}
