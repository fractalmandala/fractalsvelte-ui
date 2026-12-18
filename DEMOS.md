# Component Props & Demos (Canonical Spec)

Edit **Props used by component** and/or **Props shown in demo** (or add notes in **Notes**) for any component. Once edited, components and `src/routes/components/<name>/+page.svelte` will be revised to match this file 1:1.

> Universal styling props (`textSize`, `textColor`, `gap`, `pad`, `class`) are listed under **Props used by component**, and documented once in the layout rather than demoed per component unless explicitly listed under **Props shown in demo**.

## Core

| Component | Props used by component | Props shown in demo | Notes |
| :--- | :--- | :--- | :--- |
| `button` | `variant`, `size`, `shape`, `textSize`, `textColor`, `gap`, `children`, `class`, `...rest` | `variant`, `disabled`, `size` (`h-sm`..`h-xl`), `shape` | |
| `badge` | `variant`, `size`, `shape`, `textSize`, `textColor`, `children`, `class`, `...rest` | `variant` | |
| `card` | `title`, `description`, `surface`, `shape`, `pad`, `gap`, `textSize`, `textSecSize`, `textColor`, `textSecColor`, `footer`, `children`, `class`, `...rest` | `surface`, `shape`, `title`, `description`, `footer` | title should be textSize and textColor, description should be textSecSize and textSecColor |
| `alert` | `tone`, `shape`, `pad`, `gap`, `textSize`, `textColor`, `title`, `children`, `class`, `...rest` | `tone`, `shape`, `title` | |
| `avatar` | `src`, `alt`, `fallback`, `size`, `shape`, `textSize`, `textColor`, `class` | `size` (`h-sm`..`h-xl`), `shape`, `fallback`, `src`, `alt` | |
| `kbd` | `size`, `shape`, `surface`, `textSize`, `textColor`, `children`, `class`, `...rest` | `surface`, `size` (`h-xs`..`h-lg`), `shape` | |
| `separator` | `orientation`, `class`, `...rest` | `orientation` (`horizontal`, `vertical`) | |
| `skeleton` | `size`, `shape`, `class`, `...rest` | `size` (`h-sm`..`h-xl`), `shape` | |
| `spinner` | `size`, `textColor`, `label`, `class`, `...rest` | `size` (`h-sm`..`h-xl`) | |
| `progress` | `value`, `max`, `size`, `shape`, `label`, `class`, `...rest` | `value` (bound), `size` (`h-xs`..`h-md`), `shape` | |
| `meter` | `value`, `min`, `max`, `low`, `high`, `optimum`, `size`, `shape`, `label`, `class`, `...rest` | `value`, `low`, `high`, `optimum`, `size` (`h-xs`..`h-md`), `shape` | |
| `aspect-ratio` | `ratio`, `shape`, `children`, `class`, `...rest` | `ratio` (`16-9`, `4-3`, `1-1`), `shape` | |

## Forms

| Component | Props used by component | Props shown in demo | Notes |
| :--- | :--- | :--- | :--- |
| `label` | `textSize`, `textColor`, `children`, `class`, `...rest` | `for` (wired to `Input`) | |
| `input` | `value`, `size`, `shape`, `textSize`, `textColor`, `invalid`, `fieldClass`, `class`, `...rest` | `value` (bound), `disabled`, `invalid`, `size` (`h-sm`..`h-xl`), `shape` | |
| `textarea` | `value`, `shape`, `textSize`, `textColor`, `invalid`, `fieldClass`, `class`, `...rest` | `value` (bound), `disabled`, `invalid`, `shape` | |
| `field` | `id`, `label`, `size`, `shape`, `description`, `error`, `gap`, `textSize`, `textColor`, `children`, `class`, `...rest` | `id`, `label`, `description`, `error`, `size`, `shape` | |
| `checkbox` | `checked`, `label`, `disabled`, `id`, `size`, `shape`, `gap`, `textSize`, `textColor`, `class` | `checked` (bound + static), `disabled`, `size` (`h-sm`..`h-lg`), `shape` | |
| `switch` | `checked`, `label`, `disabled`, `id`, `size`, `gap`, `textSize`, `textColor`, `class` | `checked` (bound + static), `disabled`, `size` (`h-sm`..`h-lg`) | |
| `radio-group` | `gap`, `items`, `value`, `name`, `label`, `disabled`, `size`, `shape`, `textSize`, `textColor`, `class` | `items` (with disabled item), `value` (bound), `size` (`h-sm`..`h-lg`), `shape` | |
| `select` | `items`, `value`, `placeholder`, `name`, `label`, `disabled`, `size`, `shape`, `surface`, `textSize`, `textColor`, `class` | `items` (with disabled item), `value` (bound), `size` (`h-sm`..`h-xl`), `shape`, `surface` | |
| `slider` | `value`, `min`, `max`, `step`, `disabled`, `size`, `label`, `class` | `value` (bound), `disabled`, `size` (`h-sm`..`h-lg`) | |
| `toggle` | `pressed`, `disabled`, `variant`, `size`, `shape`, `textSize`, `textColor`, `class`, `children` | `pressed` (bound + static), `disabled`, `variant`, `size` (`h-sm`..`h-xl`), `shape` | |
| `toggle-group` | `gap`, `items`, `value`, `multiple`, `variant`, `size`, `shape`, `textSize`, `textColor`, `label`, `class` | `value` (bound), `multiple`, `variant`, `size` (`h-sm`..`h-xl`), `shape` | |
| `rating-group` | `value`, `max`, `disabled`, `gap`, `textSize`, `label`, `class` | `value` (bound) | |
| `pin-input` | `value`, `length`, `disabled`, `label`, `size`, `shape`, `gap`, `textSize`, `textColor`, `onComplete`, `class` | `value` (bound), `length`, `onComplete`, `size` (`h-md`..`h-xl`), `shape` | |

## Dates and times

| Component | Props used by component | Props shown in demo | Notes |
| :--- | :--- | :--- | :--- |
| `date-field` | `gap`, `value`, `placeholder`, `minValue`, `maxValue`, `disabled`, `label`, `size`, `shape`, `textSize`, `textColor`, `class` | `value` (bound), `size` (`h-sm`..`h-xl`), `shape` | |
| `date-range-field` | `gap`, `value`, `placeholder`, `minValue`, `maxValue`, `disabled`, `label`, `size`, `shape`, `textSize`, `textColor`, `class` | `value` (bound), `size` (`h-sm`..`h-xl`), `shape` | |
| `time-field` | `gap`, `value`, `minValue`, `maxValue`, `disabled`, `label`, `size`, `shape`, `textSize`, `textColor`, `class` | `value` (bound), `size` (`h-sm`..`h-xl`), `shape` | |
| `time-range-field` | `gap`, `value`, `minValue`, `maxValue`, `disabled`, `label`, `size`, `shape`, `textSize`, `textColor`, `class` | `value` (bound), `size` (`h-sm`..`h-xl`), `shape` | |
| `date-picker` | `gap`, `value`, `placeholder`, `minValue`, `maxValue`, `disabled`, `label`, `variant`, `size`, `shape`, `surface`, `textSize`, `textColor`, `class` | `value` (bound), `size` (`h-sm`..`h-xl`), `shape`, `surface`, `variant` | |
| `date-range-picker` | `gap`, `value`, `placeholder`, `minValue`, `maxValue`, `disabled`, `label`, `variant`, `size`, `shape`, `surface`, `textSize`, `textColor`, `class` | `value` (bound), `size` (`h-sm`..`h-xl`), `shape`, `surface`, `variant` | |

## Overlays

| Component | Props used by component | Props shown in demo | Notes |
| :--- | :--- | :--- | :--- |
| `dialog` | `gap`, `pad`, `surface`, `shape`, `open`, `title`, `description`, `trigger`, `textSize`, `textColor`, `children`, `class`, `...rest` | `surface`, `shape`, `title`, `description`, `trigger` | |
| `alert-dialog` | `gap`, `pad`, `surface`, `shape`, `open`, `title`, `description`, `actionLabel`, `onAction`, `textSize`, `textColor`, `trigger`, `class`, `...rest` | `surface`, `shape`, `title`, `description`, `actionLabel`, `onAction`, `trigger` | |
| `sheet` | `gap`, `pad`, `surface`, `shape`, `open`, `side`, `title`, `description`, `trigger`, `textSize`, `textColor`, `children`, `class`, `...rest` | `side`, `surface`, `shape`, `title`, `description`, `trigger` | |
| `popover` | `open`, `title`, `placement`, `surface`, `shape`, `pad`, `gap`, `textSize`, `textColor`, `class`, `trigger`, `children` | `placement`, `surface`, `shape`, `title`, `trigger` | |
| `tooltip` | `text`, `placement`, `surface`, `shape`, `textSize`, `textColor`, `class`, `trigger` | `placement`, `surface`, `shape`, `text`, `trigger` | |
| `dropdown-menu` | `items`, `menuLabel`, `surface`, `shape`, `size`, `pad`, `gap`, `textSize`, `textColor`, `class`, `trigger` | `surface`, `shape`, `size` (`h-sm`..`h-lg`), `menuLabel`, `items` (disabled + destructive) | |
| `context-menu` | `items`, `surface`, `shape`, `size`, `pad`, `gap`, `textSize`, `textColor`, `class`, `children` | `surface`, `shape`, `size` (`h-sm`..`h-lg`), `items` (disabled + destructive) | |
| `toast` | `Toaster`: `gap`, `surface`, `shape`, `pad`, `textSize`, `textColor`, `class` · `ToastItem`: `title`, `description`, `tone`, `surface`, `shape` | `tone`, `surface`, `shape`, `title`, `description` | |

## Disclosure

| Component | Props used by component | Props shown in demo | Notes |
| :--- | :--- | :--- | :--- |
| `tabs` | `gap`, `items`, `value`, `label`, `surface`, `variant`, `size`, `shape`, `textSize`, `textColor`, `class`, `children` | `value` (bound), `surface`, `variant`, `size` (`h-sm`..`h-xl`), `shape` | |
| `accordion` | `items`, `value`, `multiple`, `surface`, `variant`, `size`, `shape`, `textSize`, `textColor`, `children`, `class`, `...rest` | `value` (bound), `multiple`, `surface`, `variant`, `size` (`h-sm`..`h-xl`), `shape` | |
| `collapsible` | `gap`, `open`, `label`, `variant`, `size`, `shape`, `textSize`, `textColor`, `class`, `children` | `open` (bound), `variant`, `size` (`h-sm`..`h-xl`), `shape` | |

## Navigation

| Component | Props used by component | Props shown in demo | Notes |
| :--- | :--- | :--- | :--- |
| `breadcrumb` | `items`, `gap`, `textSize`, `textColor`, `class`, `...rest` | `items` | |
| `sidebar` | `gap`, `pad`, `surface`, `shape`, `groups`, `current`, `title`, `textSize`, `textColor`, `class`, `...rest` | `surface`, `shape`, `groups`, `current` | |
| `pagination` | `gap`, `count`, `perPage`, `page`, `label`, `variant`, `size`, `shape`, `textSize`, `textColor`, `class` | `page` (bound), `variant`, `size` (`h-sm`..`h-xl`), `shape` | |
| `menubar` | `gap`, `pad`, `surface`, `variant`, `menus`, `label`, `size`, `shape`, `textSize`, `textColor`, `class` | `surface`, `variant`, `size` (`h-sm`..`h-lg`), `shape` | |
| `navigation-menu` | `sections`, `label`, `gap`, `surface`, `variant`, `size`, `shape`, `textSize`, `textColor`, `class` | `variant`, `size` (`h-sm`..`h-lg`), `shape`, `surface` | |
| `toolbar` | `Toolbar`: `gap`, `pad`, `surface`, `shape`, `label`, `orientation`, `class`, `children` · `ToolbarButton`: `onclick`, `disabled`, `variant`, `size`, `shape`, `textSize`, `textColor`, `class`, `children` · `ToolbarGroup`: `items`, `value`, `label`, `gap`, `variant`, `size`, `shape`, `textSize`, `textColor`, `class` | `orientation`, `surface`, `variant`, `size` (`h-sm`..`h-lg`), `shape` | |
| `link-preview` | `href`, `openDelay`, `surface`, `shape`, `pad`, `textSize`, `textColor`, `class`, `children`, `preview` | `surface`, `shape`, `href`, `preview` | |
| `command` | `groups`, `placeholder`, `emptyText`, `label`, `surface`, `shape`, `size`, `textSize`, `textColor`, `class` | `groups`, `surface`, `shape`, `size` (`h-sm`..`h-lg`) | |

## Data and layout

| Component | Props used by component | Props shown in demo | Notes |
| :--- | :--- | :--- | :--- |
| `table` | `columns`, `rows`, `caption`, `surface`, `shape`, `textSize`, `textColor`, `class`, `...rest` | `surface`, `shape`, `columns`, `rows`, `caption` | |
| `combobox` | `items`, `value`, `placeholder`, `label`, `emptyText`, `size`, `shape`, `surface`, `textSize`, `textColor`, `class` | `value` (bound), `size` (`h-sm`..`h-xl`), `shape`, `surface` | |
| `calendar` | `gap`, `pad`, `surface`, `shape`, `value`, `placeholder`, `minValue`, `maxValue`, `textSize`, `textColor`, `class` | `value` (bound), `minValue`, `surface`, `shape` | |
| `range-calendar` | `gap`, `pad`, `surface`, `shape`, `value`, `placeholder`, `minValue`, `maxValue`, `textSize`, `textColor`, `class` | `value` (bound), `minValue`, `surface`, `shape` | |
| `scroll-area` | `pad`, `surface`, `shape`, `label`, `children`, `class`, `...rest` | `surface`, `shape` | |
