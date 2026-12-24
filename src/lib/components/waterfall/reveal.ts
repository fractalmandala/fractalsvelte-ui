export interface RevealConfig {
	threshold?: number;
	rootMargin?: string;
}

export function reveal(node: HTMLElement, config: RevealConfig = {}) {
	const { threshold = 0.15, rootMargin = '0px' } = config;
	if (typeof IntersectionObserver === 'undefined') {
		node.classList.add('in');
		return { destroy() {} };
	}
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('in');
					observer.disconnect();
				}
			}
		},
		{ threshold, rootMargin }
	);
	observer.observe(node);
	return {
		destroy() {
			observer.disconnect();
		}
	};
}
