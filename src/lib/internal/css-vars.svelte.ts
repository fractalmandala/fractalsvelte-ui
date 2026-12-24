import type { Attachment } from 'svelte/attachments';

export type CssVars = Record<string, string | number | null | undefined>;

export function cssVars(vars: () => CssVars): Attachment<HTMLElement> {
	return (node) => {
		return $effect.root(() => {
			$effect(() => {
				for (const [name, value] of Object.entries(vars())) {
					if (value === null || value === undefined) node.style.removeProperty(name);
					else node.style.setProperty(name, String(value));
				}
			});
		});
	};
}
