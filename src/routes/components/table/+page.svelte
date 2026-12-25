<script lang="ts">
	import { Table } from '@fractaldesign/fractalsvelte-ui/table';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/table/api.md?raw';
	import comments from '../../../lib/components/table/comments.md?raw';
	import demos from '../../../lib/components/table/demos.md?raw';

	const ROWS = [
		{ role: 'Design lead', name: 'Ava Chen', sessions: '128', trend: '+12%' },
		{ role: 'Engineer', name: 'Noah Park', sessions: '96', trend: '+4%' },
		{ role: 'Analyst', name: 'Mia Ross', sessions: '73', trend: '-2%' }
	];
</script>

<header class="page-header">
	<h1 class="page-title">Table</h1>
	<p class="page-desc text-secondary">Semantic table markup primitives: real thead, tbody, th and td elements.</p>
</header>

<article class="page-content">
	<PreviewStage demo="basic" demos={demos} title="Basic" description="A header row of scoped th cells over data cells." align="top">
		<div class="wfull min0">
			<Table.Root>
				<Table.Head>
					<Table.Row>
						<Table.Cell variant="header">Role</Table.Cell>
						<Table.Cell variant="header">Name</Table.Cell>
						<Table.Cell variant="header">Sessions</Table.Cell>
					</Table.Row>
				</Table.Head>
				<Table.Body>
					{#each ROWS as row, index (index)}
						<Table.Row>
							<Table.Cell>{row.role}</Table.Cell>
							<Table.Cell>{row.name}</Table.Cell>
							<Table.Cell>{row.sessions}</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="striped" demos={demos} title="Striped" description="Alternating body rows with one row marked selected." align="top">
		<div class="wfull min0">
			<Table.Root striped>
				<Table.Head>
					<Table.Row>
						<Table.Cell variant="header">Role</Table.Cell>
						<Table.Cell variant="header">Name</Table.Cell>
						<Table.Cell variant="header">Sessions</Table.Cell>
					</Table.Row>
				</Table.Head>
				<Table.Body>
					{#each ROWS as row, index (index)}
						<Table.Row selected={index === 1}>
							<Table.Cell>{row.role}</Table.Cell>
							<Table.Cell>{row.name}</Table.Cell>
							<Table.Cell>{row.sessions}</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="alignment" demos={demos} title="Alignment" description="Start, centre and end aligned columns with a row-header first cell." align="top">
		<div class="wfull min0">
			<Table.Root surface="outlined">
				<Table.Head>
					<Table.Row>
						<Table.Cell variant="header">Name</Table.Cell>
						<Table.Cell variant="header" align="center">Sessions</Table.Cell>
						<Table.Cell variant="header" align="end">Trend</Table.Cell>
					</Table.Row>
				</Table.Head>
				<Table.Body>
					{#each ROWS as row, index (index)}
						<Table.Row>
							<Table.Cell variant="header" scope="row">{row.name}</Table.Cell>
							<Table.Cell align="center">{row.sessions}</Table.Cell>
							<Table.Cell align="end">{row.trend}</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</div>
	</PreviewStage>

	<PreviewStage demo="caption" demos={demos} title="Caption" description="A captioned table and a full-span empty-state cell in a second table." align="top">
		<div class="box gap-lg wfull min0">
			<Table.Root>
				<Table.Caption>Weekly activity per team member.</Table.Caption>
				<Table.Head>
					<Table.Row>
						<Table.Cell variant="header">Role</Table.Cell>
						<Table.Cell variant="header">Name</Table.Cell>
						<Table.Cell variant="header">Sessions</Table.Cell>
					</Table.Row>
				</Table.Head>
				<Table.Body>
					{#each ROWS as row, index (index)}
						<Table.Row>
							<Table.Cell>{row.role}</Table.Cell>
							<Table.Cell>{row.name}</Table.Cell>
							<Table.Cell>{row.sessions}</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
			<Table.Root>
				<Table.Caption>The same table with no records.</Table.Caption>
				<Table.Head>
					<Table.Row>
						<Table.Cell variant="header">Role</Table.Cell>
						<Table.Cell variant="header">Name</Table.Cell>
						<Table.Cell variant="header">Sessions</Table.Cell>
					</Table.Row>
				</Table.Head>
				<Table.Body>
					<Table.Row>
						<Table.Cell colspan={3} class="data-table-empty">No records yet.</Table.Cell>
					</Table.Row>
				</Table.Body>
			</Table.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
