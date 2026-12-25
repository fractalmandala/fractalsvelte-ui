# Timeline demos

Every entry is one `PreviewStage` on `/components/timeline`, tagged `demo="<id>"`.

- `vertical` — the default ruled column: dot markers, tone accents, a current event and mono timestamps.

```svelte
<script>
	import { Timeline } from '@fractaldesign/fractalsvelte-ui/timeline';
</script>

<Timeline.Root label="Release history" textSize="text-sm" spacing="lg">
	<Timeline.Item date="2026-11-04 09:12" datetime="2026-11-04T09:12:00Z" title="v4.2.0 shipped" description="Rolling release with the reworked shell chrome." tone="success" />
	<Timeline.Item date="2026-11-18 14:40" datetime="2026-11-18T14:40:00Z" title="v4.3.0-rc.1" description="Release candidate published to the staging channel." tone="info" current />
	<Timeline.Item date="2026-12-16 18:00" datetime="2026-12-16T18:00:00Z" title="Winter cut failed" description="Backfilled after the signing step timed out." tone="danger" />
</Timeline.Root>
```

- `numbered` — `marker="number"` with `dense` and a `dashed` connector, for build pipelines and audit trails.

```svelte
<script>
	import { Timeline } from '@fractaldesign/fractalsvelte-ui/timeline';
</script>

<Timeline.Root label="Build pipeline" marker="number" line="dashed" dense spacing="sm" textSize="text-xs">
	<Timeline.Item title="Checkout" description="Source fetched with the pinned lockfile." />
	<Timeline.Item title="Typecheck" description="Zero deviations across the workspace." tone="success" />
	<Timeline.Item title="Gate" description="Registry, comment and api.md checks per family." tone="info" current />
	<Timeline.Item title="Publish" description="npm link cut for the next wave." tone="neutral" />
</Timeline.Root>
```

- `horizontal` — the same events laid out along a wrapping row, where the connector runs between beads.

```svelte
<script>
	import { Timeline } from '@fractaldesign/fractalsvelte-ui/timeline';
</script>

<Timeline.Root orientation="horizontal" label="Order fulfilment" spacing="md" textSize="text-sm">
	<Timeline.Item title="Ordered" date="Mon 09:04" description="Cart captured and paid." tone="success" />
	<Timeline.Item title="Packed" date="Tue 16:30" description="Sealed at the north depot." tone="info" />
	<Timeline.Item title="In transit" date="Wed 07:12" description="Two hubs remaining." tone="info" current />
	<Timeline.Item title="Delivered" date="ETA Fri" description="Signature required." tone="neutral" />
</Timeline.Root>
```

- `cards` — `Timeline.Content` panels carrying commits, authors and actions, plus a custom `marker` snippet.

```svelte
<script>
	import { Button } from '@fractaldesign/fractalsvelte-ui/button';
	import { Timeline } from '@fractaldesign/fractalsvelte-ui/timeline';
</script>

{#snippet ordinalBadge(state)}
	<span>{state.ordinal}</span>
{/snippet}

<Timeline.Root label="Commits" line="solid" spacing="bs">
	<Timeline.Item title="Rebuild the rail column" date="2026-11-18 14:40" marker={ordinalBadge}>
		<Timeline.Content surface="outlined" shape="modern" pad="pad-md" gap="gap-sm">
			<Timeline.Description text="Beads are sized from the h-* ladder." />
			<Button.Root variant="outline" size="h-sm">Diff</Button.Root>
		</Timeline.Content>
	</Timeline.Item>
	<Timeline.Item tone="warning" marker={ordinalBadge}>
		<Timeline.Content surface="paneled">
			<Timeline.Date text="2026-11-17 21:05" datetime="2026-11-17T21:05:00Z" caps mono />
			<Timeline.Title level={4} text="Gate rejected an invented token" weight="weight-600" />
		</Timeline.Content>
	</Timeline.Item>
</Timeline.Root>
```
