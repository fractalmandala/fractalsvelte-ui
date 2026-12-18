const FOCUSABLE =
	'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function wrapTab(event: KeyboardEvent, root: HTMLElement): void {
	if (event.key !== 'Tab') return;
	const items = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)];
	if (items.length === 0) return;
	const first = items[0];
	const last = items[items.length - 1];
	const active = document.activeElement;
	const outside = !(active instanceof Node) || !root.contains(active);
	if (event.shiftKey && (active === first || outside)) {
		event.preventDefault();
		last.focus();
	} else if (!event.shiftKey && (active === last || outside)) {
		event.preventDefault();
		first.focus();
	}
}
