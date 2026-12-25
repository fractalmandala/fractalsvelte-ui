# Table demos

Each entry is one `PreviewStage` on `/components/table`, tagged `demo="<id>"`.

- `basic` — a plain records table with a header row of scoped `th` cells and data cells.

```svelte
<script>
	import { Table } from '@fractaldesign/fractalsvelte-ui/table';
</script>

<Table.Root>
	<Table.Head>
		<Table.Row>
			<Table.Cell variant="header">Role</Table.Cell>
			<Table.Cell variant="header">Name</Table.Cell>
		</Table.Row>
	</Table.Head>
	<Table.Body>
		<Table.Row>
			<Table.Cell>Design lead</Table.Cell>
			<Table.Cell>Ava Chen</Table.Cell>
		</Table.Row>
	</Table.Body>
</Table.Root>
```

- `striped` — alternating row shading with one selected row marked.

```svelte
<script>
	import { Table } from '@fractaldesign/fractalsvelte-ui/table';
</script>

<Table.Root striped>
	<Table.Head>
		<Table.Row>
			<Table.Cell variant="header">Role</Table.Cell>
			<Table.Cell variant="header">Name</Table.Cell>
		</Table.Row>
	</Table.Head>
	<Table.Body>
		<Table.Row><Table.Cell>Design lead</Table.Cell><Table.Cell>Ava Chen</Table.Cell></Table.Row>
		<Table.Row selected><Table.Cell>Engineer</Table.Cell><Table.Cell>Noah Park</Table.Cell></Table.Row>
		<Table.Row><Table.Cell>Analyst</Table.Cell><Table.Cell>Mia Ross</Table.Cell></Table.Row>
	</Table.Body>
</Table.Root>
```

- `alignment` — centre- and right-aligned columns alongside the default start-aligned column.

```svelte
<script>
	import { Table } from '@fractaldesign/fractalsvelte-ui/table';
</script>

<Table.Root surface="outlined">
	<Table.Head>
		<Table.Row>
			<Table.Cell variant="header">Name</Table.Cell>
			<Table.Cell variant="header" align="center">Sessions</Table.Cell>
			<Table.Cell variant="header" align="end">Trend</Table.Cell>
		</Table.Row>
	</Table.Head>
	<Table.Body>
		<Table.Row>
			<Table.Cell variant="header" scope="row">Ava Chen</Table.Cell>
			<Table.Cell align="center">128</Table.Cell>
			<Table.Cell align="end">+12%</Table.Cell>
		</Table.Row>
	</Table.Body>
</Table.Root>
```

- `caption` — a captioned table, including a full-span empty-state cell in the body.

```svelte
<script>
	import { Table } from '@fractaldesign/fractalsvelte-ui/table';
</script>

<Table.Root>
	<Table.Caption>Weekly activity per team member.</Table.Caption>
	<Table.Head>
		<Table.Row>
			<Table.Cell variant="header">Role</Table.Cell>
			<Table.Cell variant="header">Name</Table.Cell>
		</Table.Row>
	</Table.Head>
	<Table.Body>
		<Table.Row>
			<Table.Cell>Design lead</Table.Cell>
			<Table.Cell>Ava Chen</Table.Cell>
		</Table.Row>
		<Table.Row>
			<Table.Cell colspan={2} class="data-table-empty">No records yet.</Table.Cell>
		</Table.Row>
	</Table.Body>
</Table.Root>
```
