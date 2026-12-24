import type { CanvasStroke } from './canvas-tokens.js';

export function paintStrokes(
	ctx: CanvasRenderingContext2D,
	strokes: CanvasStroke[],
	width: number,
	height: number
): void {
	ctx.clearRect(0, 0, width, height);
	for (const stroke of strokes) {
		if (stroke.points.length === 0) continue;
		ctx.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
		ctx.strokeStyle = stroke.color;
		ctx.lineWidth = stroke.width;
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.beginPath();
		const first = stroke.points[0];
		ctx.moveTo(first.x * width, first.y * height);
		for (let index = 1; index < stroke.points.length; index += 1) {
			const point = stroke.points[index];
			ctx.lineTo(point.x * width, point.y * height);
		}
		if (stroke.points.length === 1) {
			ctx.lineTo(first.x * width + 0.01, first.y * height + 0.01);
		}
		ctx.stroke();
	}
	ctx.globalCompositeOperation = 'source-over';
}

export function renderCanvas(canvas: HTMLCanvasElement, strokes: CanvasStroke[]): void {
	const ctx = canvas.getContext('2d');
	if (!ctx) return;
	const ratio = window.devicePixelRatio || 1;
	const width = canvas.width / ratio;
	const height = canvas.height / ratio;
	ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
	paintStrokes(ctx, strokes, width, height);
}

export function resolveColor(node: HTMLElement): string {
	const color = window.getComputedStyle(node).color;
	return color === '' || color === 'transparent' ? 'rgb(0, 0, 0)' : color;
}

export function downloadCanvas(canvas: HTMLCanvasElement, fileName: string): void {
	const link = document.createElement('a');
	link.href = canvas.toDataURL('image/png');
	link.download = fileName;
	link.click();
}
