# provider comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## ProviderRoot.svelte

- `ProviderRootProps`: Extends `BitsConfigProps` from Bits UI and wraps the subtree in `BitsTooltip.Provider` alongside `BitsConfig` at the application root.
- `delayDuration`: Default tooltip open hover delay in milliseconds. @default 300
- `skipDelayDuration`: Grace period in milliseconds before resetting the tooltip open delay. @default 300
- `disableHoverableContent`: Prevents tooltips from remaining open when hovering tooltip content. @default false
