<script lang="ts">
	import { Command as BitsCommand } from 'bits-ui';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	export interface CommandItem {
		value: string;
		label: string;
		keywords?: string[];
		onSelect?: () => void;
	}

	export interface CommandGroup {
		heading: string;
		items: CommandItem[];
	}

	interface Props extends StylePropsFor<'command'> {
		groups: CommandGroup[];
		placeholder?: string;
		emptyText?: string;
		label?: string;
		class?: string;
	}

	let {
		groups,
		placeholder = 'Type a command…',
		emptyText = 'No results found.',
		label = 'Command menu',
		class: className,
		...rest
	}: Props = $props();

	const resolved = $derived(
		resolveStyle('command', rest, {
			surface: 'overlayed',
			shape: 'mincurved',
			size: 'h-md',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsCommand.Root
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['box', s.surface, s.textColor, className]}
	{label}
>
	<BitsCommand.Input class="input px-md" data-size="h-lg" data-text-size={s.textSize} {placeholder} />
	<BitsCommand.List class="box gap-xs pad-xs">
		<BitsCommand.Empty class="text-muted px-sm">{emptyText}</BitsCommand.Empty>
		{#each groups as group (group.heading)}
			<BitsCommand.Group>
				<BitsCommand.GroupHeading class="text-muted text-xs px-sm weight-600">
					{group.heading}
				</BitsCommand.GroupHeading>
				<BitsCommand.GroupItems>
					{#each group.items as item (item.value)}
						<BitsCommand.Item
							value={item.value}
							keywords={item.keywords}
							onSelect={item.onSelect}
							data-size={s.size}
							class="item row ycenter px-sm"
						>
							{item.label}
						</BitsCommand.Item>
					{/each}
				</BitsCommand.GroupItems>
			</BitsCommand.Group>
		{/each}
	</BitsCommand.List>
</BitsCommand.Root>
