# command comments

Documentation text moved out of the source files. Each entry names the file and the member it described.

## CommandGroup.svelte

- Omits display utilities such as `.box` so Bits UI's HTML `hidden` attribute hides empty filtered groups cleanly via Fractalstyler's `[hidden] { display: none; }` rule. Wrap items inside `Command.GroupItems` which supplies `.box`.

## CommandInput.svelte

- Wraps `BitsCommand.Input` inside a `bb-sub` search bar with a leading `luSearch` icon unless a custom `child` snippet is supplied.

## CommandRoot.svelte

- Fuzzy-searchable command menu supporting inline surfaces (`elevated` by default), `shape`, `width`, custom `filter`, and `computeCommandScore` export.
