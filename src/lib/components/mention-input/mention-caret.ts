export interface MentionCaretBox {
	x: number;
	y: number;
	line: number;
}

let engine: CanvasRenderingContext2D | null | undefined;

function context(): CanvasRenderingContext2D | null {
	if (engine === undefined) {
		engine = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
	}
	return engine;
}

function number(value: string): number {
	const parsed = Number.parseFloat(value);
	return Number.isFinite(parsed) ? parsed : 0;
}

function fontOf(paint: CSSStyleDeclaration, size: number): string {
	const style = paint.fontStyle === 'italic' ? 'italic ' : '';
	const weight = paint.fontWeight || '400';
	return `${style}${weight} ${size}px ${paint.fontFamily}`;
}

function widthOf(ctx: CanvasRenderingContext2D, font: string, value: string): number {
	if (ctx.font !== font) ctx.font = font;
	return ctx.measureText(value).width;
}

function walkWrapped(
	value: string,
	ctx: CanvasRenderingContext2D,
	font: string,
	limit: number
): { line: number; x: number } {
	const segments = value.split('\n');
	let line = 0;
	let buffer = '';
	for (let index = 0; index < segments.length; index++) {
		if (index > 0) line += 1;
		buffer = '';
		for (const token of segments[index].split(/(\s+)/)) {
			if (token === '') continue;
			if (/^\s+$/.test(token)) {
				buffer += token;
				continue;
			}
			const merged = buffer + token;
			if (limit > 0 && widthOf(ctx, font, merged) > limit && buffer.trim() !== '') {
				line += 1;
				buffer = token;
			} else {
				buffer = merged;
			}
		}
	}
	return { line, x: widthOf(ctx, font, buffer) };
}

export function caretBox(
	node: HTMLInputElement | HTMLTextAreaElement,
	index: number,
	multiline: boolean
): MentionCaretBox | null {
	if (typeof window === 'undefined') return null;
	const rect = node.getBoundingClientRect();
	if (rect.width === 0 && rect.height === 0) return null;
	const paint = window.getComputedStyle(node);
	const size = number(paint.fontSize) || 16;
	const lineHeight = number(paint.lineHeight) || Math.round(size * 1.35);
	const paddingLeft = number(paint.paddingLeft);
	const paddingRight = number(paint.paddingRight);
	const paddingTop = number(paint.paddingTop);
	const caret = Math.max(0, Math.min(index, node.value.length));
	const before = node.value.slice(0, caret);
	const wraps = multiline && paint.whiteSpace !== 'nowrap';
	const limit = wraps ? node.clientWidth - paddingLeft - paddingRight : 0;
	const font = fontOf(paint, size);
	const ctx = context();
	let line = 0;
	let x = 0;
	if (ctx) {
		const walked = wraps
			? walkWrapped(before, ctx, font, limit)
			: { line: 0, x: widthOf(ctx, font, before) };
		line = walked.line;
		x = walked.x;
	} else {
		const tail = before.slice(before.lastIndexOf('\n') + 1);
		line = before.split('\n').length - 1;
		x = tail.length * size * 0.55;
	}
	const left = rect.left + number(paint.borderLeftWidth) + paddingLeft + x - node.scrollLeft;
	const top = rect.top + number(paint.borderTopWidth) + paddingTop + (line + 1) * lineHeight - node.scrollTop;
	return {
		x: Math.min(Math.max(left, rect.left + 4), Math.max(rect.right - paddingRight - 4, rect.left + 4)),
		y: Math.min(Math.max(top, rect.top + lineHeight), rect.bottom),
		line
	};
}

export function fallbackBox(node: HTMLElement): MentionCaretBox {
	const rect = node.getBoundingClientRect();
	return { x: rect.left, y: rect.bottom, line: 0 };
}
