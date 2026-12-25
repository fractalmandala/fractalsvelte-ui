# Command API

## Command.Root

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable highlighted command item value. |
| `surface` | `elevated \| outlined \| vacant \| paneled \| glass` | `elevated` | Inline surface fill, border, and elevation of the command palette. |
| `shape` | `rect \| mincurved \| modern \| curved` | `modern` | Corner radius preset of the command container. |
| `width` | `width-xs \| width-sm \| width-md \| width-bs \| width-lg \| width-xl \| width-2xl \| width-3xl \| width-4xl \| width-full` | `width-md` | Maximum width rung of the command container. |
| `label` | `string` | `—` | Accessible screen-reader label describing the command menu. |
| `shouldFilter` | `true \| false` | `true` | Automatically filters and sorts items against the input query. |
| `filter` | `(value: string, search: string, keywords?: string[]) => number` | `computeCommandScore` | Custom scoring function returning `0`–`1` relevance. |
| `loop` | `true \| false` | `true` | Wraps Up/Down arrow navigation around filtered results. |
| `onValueChange` | `(value: string) => void` | `—` | Called whenever keyboard or pointer moves active highlight. |
| `onStateChange` | `(state: Readonly<CommandState>) => void` | `—` | Called with live query, value, and filtered group/item sets. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the command root element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Command.Input` and `Command.List` hierarchy. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom command root elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.Input

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | Bindable filter query typed by the user. |
| `autofocus` | `true \| false` | `false` | Focuses the search input immediately on mount. |
| `placeholder` | `string` | `—` | Placeholder text shown while query is empty. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the `<input>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet bypassing the default icon input wrapper. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.List

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the scrollable results region. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Command.Viewport`, groups, separators, and `Command.Empty`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom list wrappers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.Viewport

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the viewport box inside `Command.List`. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Command.Group`, `Command.Item`, and `Command.Empty` nodes. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom viewports. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.Empty

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false` | `false` | Keeps the empty message mounted even when items match. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the empty-state element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Fallback message displayed when zero items match the query. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom empty state elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.Group

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `—` | Unique group identifier tracked in `filtered.groups`. |
| `forceMount` | `true \| false` | `false` | Forces the group visible regardless of matching items. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group container (automatically hidden when empty). |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | `Command.GroupHeading` and `Command.GroupItems`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom group containers. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.GroupHeading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group heading element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Section heading text; must sit inside `Command.Group`. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom heading elements. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.GroupItems

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the group items container. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Flex-column stack of `Command.Item` and `Command.LinkItem` entries. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom item lists. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.Item

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `textContent` | Unique command key matched and scored during filtering. |
| `keywords` | `string[]` | `[]` | Additional search aliases matched alongside `value`. |
| `disabled` | `true \| false` | `false` | Prevents selecting this command via click or keyboard. |
| `forceMount` | `true \| false` | `false` | Keeps the item rendered regardless of current search filter. |
| `onSelect` | `() => void` | `—` | Called when clicked or confirmed with Enter. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the item element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Icon, label, and optional shortcut hint content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom item rows. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.LinkItem

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | `—` | Anchor destination URL navigated when selected. |
| `value` | `string` | `textContent` | Unique command key matched and scored during filtering. |
| `keywords` | `string[]` | `[]` | Additional search aliases matched alongside `value`. |
| `disabled` | `true \| false` | `false` | Disables activation on this link item. |
| `forceMount` | `true \| false` | `false` | Keeps the link item visible regardless of query filtering. |
| `onSelect` | `() => void` | `—` | Callback fired before/on navigation selection. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the link `<a>` element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Anchor label and icon content. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom link rows. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.Separator

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `true \| false` | `false` | Keeps separator visible even when surrounding groups hide. |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the divider rule element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom separators. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |

## Command.Loading

| Prop | Values | Default | Description |
| --- | --- | --- | --- |
| `progress` | `number` | `—` | Optional 0–100 async loading progress percentage (`aria-valuenow`). |
| `ref` | `HTMLElement \| null` | `null` | Bindable reference to the loading region element. |
| `class` | `ClassValue` | `—` | Extra Fractalstyler classes added last. |
| `children` | `Snippet` | `—` | Loading status copy shown while fetching async items. |
| `child` | `Snippet<[{ props }]>` | `—` | Escape hatch snippet for custom loading indicators. |
| `restProps` | HTML attributes | `—` | Unlisted attributes such as `id`, `name`, `aria-*`, `data-*` and `placeholder` spread onto the element this part renders. |
