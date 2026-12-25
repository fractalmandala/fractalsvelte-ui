<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luClock, luSmile } from '@fractaldesign/icons/lucide';
	import {
		MentionInput,
		type MentionInputItemState
	} from '@fractaldesign/fractalsvelte-ui/mention-input';
	import ApiReference from '../../../workbench/ApiReference.svelte';
	import CommentsNotes from '../../../workbench/CommentsNotes.svelte';
	import PreviewStage from '../../../workbench/PreviewStage.svelte';
	import api from '../../../lib/components/mention-input/api.md?raw';
	import comments from '../../../lib/components/mention-input/comments.md?raw';
	import demos from '../../../lib/components/mention-input/demos.md?raw';

	interface Person {
		handle: string;
		name: string;
		role: string;
	}

	const PEOPLE: Person[] = [
		{ handle: 'ada', name: 'Ada Lovelace', role: 'Engine lead' },
		{ handle: 'grace', name: 'Grace Hopper', role: 'Compiler team' },
		{ handle: 'kai', name: 'Kai Ostrom', role: 'Design systems' },
		{ handle: 'mira', name: 'Mira Shah', role: 'Audio DSP' },
		{ handle: 'noor', name: 'Noor Aziz', role: 'QA' }
	];

	const EMOJI: Person[] = [
		{ handle: 'party', name: 'party', role: 'celebrate' },
		{ handle: 'fire', name: 'fire', role: 'hot take' },
		{ handle: 'eyes', name: 'eyes', role: 'look here' },
		{ handle: 'sparkles', name: 'sparkles', role: 'new' }
	];

	function filterPeople(list: Person[], query: string): Person[] {
		const needle = query.trim().toLowerCase().replace(/\s.*$/, '');
		if (needle === '') return list;
		return list.filter(
			(person) =>
				person.handle.toLowerCase().startsWith(needle) ||
				person.name.toLowerCase().includes(needle)
		);
	}

	let basicText = $state('Ping  about the shader pass');
	let basicQuery = $state('');
	let symbolText = $state('');
	let symbolQuery = $state('');
	let symbolSymbol = $state('@');
	let multiText = $state('');
	let multiQuery = $state('');
	let customText = $state('');
	let customQuery = $state('');
	let emptyText = $state('');
	let emptyQuery = $state('');
	let topText = $state('');
	let topQuery = $state('');
	let lastInsert = $state('nothing yet');

	const basicVisible = $derived(filterPeople(PEOPLE, basicQuery));
	const symbolVisible = $derived(
		filterPeople(symbolSymbol === ':' ? EMOJI : PEOPLE, symbolQuery)
	);
	const customVisible = $derived(filterPeople(PEOPLE, customQuery));
	const emptyVisible = $derived(
		filterPeople(PEOPLE, emptyQuery).filter((person) => person.handle !== 'grace')
	);
	const topVisible = $derived(filterPeople(PEOPLE, topQuery));

	function initials(name: string): string {
		return name
			.split(' ')
			.map((part) => part[0] ?? '')
			.slice(0, 2)
			.join('');
	}
</script>

<header class="page-header">
	<h1 class="page-title">Mention Input</h1>
	<p class="page-desc text-secondary">
		In-text @ mentions: caret-scanned trigger, CSS-anchor popup, combobox ARIA on a plain field.
	</p>
</header>

<article class="page-content">
	{#snippet peopleRows(list: Person[])}
		{#each list as person (person.handle)}
			<MentionInput.Item
				value={person.handle}
				label={person.name}
				detail={person.role}
				disabled={person.handle === 'noor'}
			/>
		{/each}
	{/snippet}
	<PreviewStage
		demo="basic"
		demos={demos}
		title="Team Mentions"
		description="Type @ and keep typing a name; the popup filters the roster by the bindable query, Enter or click inserts @Full Name, Escape dismisses and ArrowUp/Down walk the list."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<MentionInput.Root
				bind:value={basicText}
				bind:query={basicQuery}
				label="Team mentions"
				onSelect={(selection) => {
					lastInsert = `@${selection.label} (${selection.value})`;
				}}
			>
				<MentionInput.Field placeholder="Ping a teammate with @..." />
				<MentionInput.Popup>
					{@render peopleRows(basicVisible)}
					<MentionInput.Empty />
				</MentionInput.Popup>
			</MentionInput.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span class="text-muted">text:</span>
				<span class="grow min0 font-mono text-primary">{basicText || '—'}</span>
			</div>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span class="text-muted">last inserted:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-primary">
					{lastInsert}
				</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="symbols"
		demos={demos}
		title="Multiple Trigger Symbols"
		description="symbols={['@', ':']} arms two triggers on one field; onQueryChange reports which symbol opened the popup and the page swaps the option source accordingly."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<MentionInput.Root
				bind:value={symbolText}
				bind:query={symbolQuery}
				label="People and emoji"
				symbols={['@', ':']}
				onQueryChange={(_query, symbol) => {
					symbolSymbol = symbol;
				}}
			>
				<MentionInput.Field placeholder="Try @ada or :fire ..." />
				<MentionInput.Popup>
					{@render peopleRows(symbolVisible)}
					<MentionInput.Empty text={`Nothing for ${symbolSymbol}`} />
				</MentionInput.Popup>
			</MentionInput.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span class="text-muted">active symbol:</span>
				<span class="px-sm py-xs round text-xs font-mono bg-panel border-subtle text-theme">
					{symbolSymbol}
				</span>
				<span class="text-muted">query:</span>
				<span class="font-mono text-primary">{symbolQuery || '—'}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="multiline"
		demos={demos}
		title="Multiline Composer"
		description="multiline roots scan per line: Enter accepts the highlighted mention while Shift+Enter writes a newline, and a line break ends any trigger."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<MentionInput.Root bind:value={multiText} bind:query={multiQuery} label="Reply" multiline>
				<MentionInput.Field
					rows={4}
					placeholder="Write a reply, mention with @, Shift+Enter for new lines..."
				/>
				<MentionInput.Popup maxHeight="max-h-md">
					{@render peopleRows(filterPeople(PEOPLE, multiQuery))}
					<MentionInput.Empty />
				</MentionInput.Popup>
			</MentionInput.Root>
			<pre
				class="pad-sm mincurved border-subtle bg-panel text-sm wfull min0 font-mono"
			>{multiText || 'The live value renders here.'}</pre>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="custom-rows"
		demos={demos}
		title="Custom Option Rows"
		description="leading initials, trailing hint text and the children slot on MentionInput.Item; hover and keyboard highlight share the same row state."
		align="top"
	>
		<div class="box gap-md wfull measure-lg">
			<MentionInput.Root bind:value={customText} bind:query={customQuery} label="Styled mentions">
				<MentionInput.Field placeholder="Mention someone with a rich row..." />
				<MentionInput.Popup>
					{#each customVisible as person (person.handle)}
						<MentionInput.Item value={person.handle} label={person.name} disabled={person.handle === 'noor'}>
							{#snippet leading(state: MentionInputItemState)}
								<span
									class={['row ycenter xcenter square h-md round text-xs weight-600', state.highlighted ? 'bg-theme text-inverse' : 'bg-button text-secondary']}
								>
									{initials(person.name)}
								</span>
							{/snippet}
							{#snippet trailing(state: MentionInputItemState)}
								<span class={state.highlighted ? 'text-theme' : 'text-muted'}>
									<Icon icon={person.handle === 'noor' ? luClock : luSmile} size={13} />
								</span>
							{/snippet}
						</MentionInput.Item>
					{/each}
					<MentionInput.Empty />
				</MentionInput.Popup>
			</MentionInput.Root>
			<div class="row wrap ycenter gap-sm text-sm text-secondary">
				<span class="text-muted">text:</span>
				<span class="grow min0 font-mono text-primary">{customText || '—'}</span>
			</div>
		</div>
	</PreviewStage>

	<PreviewStage
		demo="states"
		demos={demos}
		title="Empty, Disabled and Placement"
		description="showWhenEmpty keeps the popup open with MentionInput.Empty; a disabled root freezes the field; placement='top' opens the panel above the caret."
		align="top"
	>
		<div class="box gap-lg wfull measure-lg">
			<MentionInput.Root
				bind:value={emptyText}
				bind:query={emptyQuery}
				label="Empty state mentions"
				showWhenEmpty
			>
				<MentionInput.Field placeholder="Type @zzz to see the empty state..." />
				<MentionInput.Popup>
					{@render peopleRows(emptyVisible)}
					<MentionInput.Empty text={`No teammate matches "${emptyQuery}"`} />
				</MentionInput.Popup>
			</MentionInput.Root>
			<MentionInput.Root value="@ada was mentioned before" label="Disabled mentions" disabled>
				<MentionInput.Field placeholder="Disabled field" />
			</MentionInput.Root>
			<MentionInput.Root
				bind:value={topText}
				bind:query={topQuery}
				label="Upward mentions"
				placement="top"
			>
				<MentionInput.Field placeholder="Popup opens above with placement='top'..." />
				<MentionInput.Popup>
					{@render peopleRows(topVisible)}
					<MentionInput.Empty />
				</MentionInput.Popup>
			</MentionInput.Root>
		</div>
	</PreviewStage>

	<ApiReference source={api} />
	<CommentsNotes source={comments} />
</article>
