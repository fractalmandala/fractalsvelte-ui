import { untrack } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import type { Orientation } from '../../tokens.js';
import type { ResizableApi, ResizableBox, ResizableHandleInfo, ResizablePaneRecord } from './context.js';
import { SPLIT_PX } from './resizable-tokens.js';

const EPS = 0.05;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const sum = (a: number[]) => a.reduce((t, v) => t + v, 0);

function fit(panes: ResizablePaneRecord[], raw: number[]): number[] {
	const s = raw.map((v, i) =>
		clamp(v, panes[i].minSize, Math.max(panes[i].minSize, panes[i].maxSize))
	);
	for (let pass = 0; pass < 6; pass++) {
		const delta = 100 - sum(s);
		if (Math.abs(delta) < EPS / 10) break;
		const open = s
			.map((v, i) => i)
			.filter((i) => (delta > 0 ? s[i] < panes[i].maxSize - EPS : s[i] > panes[i].minSize + EPS));
		if (open.length === 0) break;
		for (const i of open) {
			s[i] = clamp(
				s[i] + delta / open.length,
				panes[i].minSize,
				Math.max(panes[i].minSize, panes[i].maxSize)
			);
		}
	}
	return s;
}

function resolve(panes: ResizablePaneRecord[], overrides: Record<string, number>): number[] {
	if (panes.length === 0) return [];
	const raw = panes.map((p) => overrides[p.id] ?? p.defaultSize ?? NaN);
	const unset = raw.filter((v) => Number.isNaN(v)).length;
	const known = sum(raw.filter((v) => !Number.isNaN(v)));
	const share = unset > 0 ? Math.max(0, 100 - known) / unset : 0;
	const filled = raw.map((v) => (Number.isNaN(v) ? share : v));
	const total = sum(filled);
	const scaled = total > 0 && Math.abs(total - 100) > EPS ? filled.map((v) => (v / total) * 100) : filled;
	return fit(panes, scaled);
}

export function cssBoxVars(box: ResizableBox | undefined): Attachment<HTMLElement> {
	return (node) => {
		if (!box) return;
		node.style.setProperty('--ix', String(Math.round(box.ix * 10) / 10));
		node.style.setProperty('--iy', String(Math.round(box.iy * 10) / 10));
		node.style.setProperty('--iw', String(Math.round(box.iw * 10) / 10));
		node.style.setProperty('--ih', String(Math.round(box.ih * 10) / 10));
	};
}

export class ResizableController implements ResizableApi {
	private panesState = $state.raw<ResizablePaneRecord[]>([]);
	private overridesState = $state.raw<Record<string, number>>({});
	private metricsState = $state({ w: 0, h: 0 });
	private touchedState = $state(false);
	private root: HTMLElement | undefined;
	private readonly read: { orientation: () => Orientation };

	constructor(read: { orientation: () => Orientation }) {
		this.read = read;
	}

	orientation(): Orientation {
		return this.read.orientation();
	}

	panes(): ResizablePaneRecord[] {
		return this.panesState;
	}

	sizes(): number[] {
		return resolve(this.panesState, this.overridesState);
	}

	count(): number {
		return this.panesState.length;
	}

	touched(): boolean {
		return this.touchedState;
	}

	register(pane: ResizablePaneRecord): () => void {
		this.panesState = [...this.panesState, pane];
		return () => {
			this.panesState = this.panesState.filter((p) => p !== pane);
		};
	}

	sort(): void {
		untrack(() => {
			const order = [...this.panesState].sort((a, b) =>
				a.el && b.el
					? a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING
						? -1
						: 1
					: 0
			);
			if (order.every((entry, i) => entry === this.panesState[i])) return;
			this.panesState = order;
		});
	}

	setRoot(el: HTMLElement | undefined): void {
		this.root = el;
		this.measure();
	}

	measure(): void {
		if (!this.root) {
			this.metricsState = { w: 0, h: 0 };
			return;
		}
		this.metricsState = { w: this.root.clientWidth, h: this.root.clientHeight };
	}

	indexOf(id: string): number {
		return this.panesState.findIndex((p) => p.id === id);
	}

	sizeOf(id: string): number | undefined {
		return this.sizes()[this.indexOf(id)];
	}

	handleInfo(index: number): ResizableHandleInfo {
		const pane = this.panesState[index];
		if (!pane) return { id: undefined, now: 0, min: 0, max: 100 };
		return {
			id: pane.id,
			now: this.sizes()[index] ?? 0,
			min: pane.minSize,
			max: Math.min(100, pane.maxSize)
		};
	}

	dragSpan(): number {
		const metrics = this.metricsState;
		if (this.read.orientation() === 'horizontal') return Math.max(1, metrics.w);
		return Math.max(1, metrics.h - Math.max(0, this.panesState.length - 1) * SPLIT_PX);
	}

	resizeBy(index: number, delta: number): void {
		const a = this.panesState[index];
		const b = this.panesState[index + 1];
		if (!a || !b) return;
		const s = this.sizes();
		const pair = s[index] + s[index + 1];
		const na = clamp(s[index] + delta, a.minSize, Math.max(a.minSize, a.maxSize));
		const nb = clamp(pair - na, b.minSize, Math.max(b.minSize, b.maxSize));
		this.overridesState = { ...this.overridesState, [a.id]: na, [b.id]: pair - nb };
		this.touchedState = true;
	}

	jump(index: number, to: 'min' | 'max'): void {
		this.resizeBy(index, to === 'min' ? -100 : 100);
	}

	reset(index: number): void {
		const a = this.panesState[index];
		const b = this.panesState[index + 1];
		if (!a || !b) return;
		const d = resolve(this.panesState, {});
		const s = this.sizes();
		const base = d[index] + d[index + 1];
		if (base <= 0) return;
		const pair = s[index] + s[index + 1];
		const na = (d[index] / base) * pair;
		this.overridesState = { ...this.overridesState, [a.id]: na, [b.id]: pair - na };
		this.touchedState = true;
	}

	seed(next: number[]): void {
		if (next.length !== this.panesState.length || this.panesState.length === 0) return;
		this.overridesState = Object.fromEntries(this.panesState.map((p, i) => [p.id, next[i]]));
	}

	paneBox(index: number): ResizableBox | undefined {
		return this.stackLayout()?.panes[index];
	}

	handleBox(index: number): ResizableBox | undefined {
		return this.stackLayout()?.handles[index];
	}

	private stackLayout(): { panes: ResizableBox[]; handles: ResizableBox[] } | undefined {
		const metrics = this.metricsState;
		const s = this.sizes();
		if (metrics.w <= 0 || metrics.h <= 0 || s.length === 0) return undefined;
		const avail = Math.max(1, metrics.h - Math.max(0, s.length - 1) * SPLIT_PX);
		const panes: ResizableBox[] = [];
		const handles: ResizableBox[] = [];
		let y = 0;
		for (let i = 0; i < s.length; i++) {
			const ih = (s[i] / 100) * avail;
			panes.push({ ix: 0, iy: y, iw: metrics.w, ih });
			y += ih;
			if (i < s.length - 1) {
				handles.push({ ix: 0, iy: y, iw: metrics.w, ih: SPLIT_PX });
				y += SPLIT_PX;
			}
		}
		return { panes, handles };
	}
}
