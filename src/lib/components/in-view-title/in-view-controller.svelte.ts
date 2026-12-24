import type { Attachment } from 'svelte/attachments';

export interface InViewOptions {
	once: boolean;
	threshold: number;
	rootMargin: string;
}

export interface InViewObserver {
	(node: HTMLElement): void;
}

export interface InViewController {
	readonly inView: boolean;
	markInView: () => void;
	reset: () => void;
	attach: () => Attachment<HTMLElement>;
}

export const DEFAULT_IN_VIEW_OPTIONS: InViewOptions = {
	once: true,
	threshold: 0.25,
	rootMargin: '0px'
};

export function createInViewController(
	options: () => InViewOptions = () => DEFAULT_IN_VIEW_OPTIONS
): InViewController {
	let inView = $state(false);

	function start(node: HTMLElement): () => void {
		const current = options();
		if (typeof IntersectionObserver === 'undefined') {
			inView = true;
			return () => undefined;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						inView = true;
						if (options().once) observer.disconnect();
					} else if (!options().once) {
						inView = false;
					}
				}
			},
			{ threshold: current.threshold, rootMargin: current.rootMargin }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}

	return {
		get inView() {
			return inView;
		},
		markInView() {
			inView = true;
		},
		reset() {
			inView = false;
		},
		attach() {
			return (node) =>
				$effect.root(() => {
					$effect(() => {
						const stop = start(node);
						return () => stop();
					});
				});
		}
	};
}
