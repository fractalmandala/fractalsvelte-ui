import { page } from '$app/state';

export function createRouteUtils() {
	const segments = $derived(page.url.pathname.split('/').filter(Boolean));
	const depth = $derived(segments.length);

	return {
		get segments() {
			return segments;
		},
		get depth() {
			return depth;
		},
		get pathname() {
			return page.url.pathname;
		},
		isSegmentAt(index: number, value: string): boolean {
			const targetIndex = index < 0 ? segments.length + index : index;
			return segments[targetIndex] === value;
		},
		hasSegment(value: string): boolean {
			return segments.includes(value);
		},
		getSegment(index: number): string | undefined {
			const targetIndex = index < 0 ? segments.length + index : index;
			return segments[targetIndex];
		},
		startsWith(pathSegments: string[]): boolean {
			if (pathSegments.length > segments.length) return false;
			return pathSegments.every((seg, i) => segments[i] === seg);
		}
	};
}

export const route = createRouteUtils();
