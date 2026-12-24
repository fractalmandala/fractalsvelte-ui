import type { Gap } from '../../tokens.js';

export const TEXT_REVEAL_TAGS = ['h1', 'h2', 'h3', 'h4', 'p', 'div'] as const;
export type TextRevealTag = (typeof TEXT_REVEAL_TAGS)[number];

export const TEXT_REVEAL_UNITS = ['word', 'char'] as const;
export type TextRevealUnit = (typeof TEXT_REVEAL_UNITS)[number];

export const TEXT_REVEAL_ENTERS = [
	'edge-bottom',
	'edge-top',
	'up',
	'down',
	'left',
	'right',
	'scale',
	'fade',
	'blur'
] as const;
export type TextRevealEnter = (typeof TEXT_REVEAL_ENTERS)[number];

export const TEXT_REVEAL_SPRINGS = ['gentle', 'snappy', 'bouncy', 'stiff', 'slow'] as const;
export type TextRevealSpring = (typeof TEXT_REVEAL_SPRINGS)[number];

export const TEXT_REVEAL_ENTER_CLASS: Record<TextRevealEnter, string> = {
	'edge-bottom': 'enter-edge-bottom',
	'edge-top': 'enter-edge-top',
	up: 'enter-up',
	down: 'enter-down',
	left: 'enter-left',
	right: 'enter-right',
	scale: 'enter-scale',
	fade: 'enter-fade',
	blur: 'enter-blur'
};

export const TEXT_REVEAL_SPRING_CLASS: Record<TextRevealSpring, string> = {
	gentle: 'spring-gentle',
	snappy: 'spring-snappy',
	bouncy: 'spring-bouncy',
	stiff: 'spring-stiff',
	slow: 'spring-slow'
};

export const TEXT_REVEAL_GAPS: readonly Gap[] = ['gap-xs', 'gap-sm', 'gap-md', 'gap-bs', 'gap-lg'];
export const TEXT_REVEAL_DEFAULT_STAGGER = 90;
export const TEXT_REVEAL_DEFAULT_GAP: Gap = 'gap-xs';
export const TEXT_REVEAL_NBSP = '\u00A0';

export function textRevealLines(text: string): string[] {
	return text.split('\n');
}

export function textRevealSegments(line: string, unit: TextRevealUnit): string[] {
	if (unit === 'char') return Array.from(line);
	return line.split(/( )/).filter((piece) => piece !== '');
}

export function textRevealOffset(line: string, unit: TextRevealUnit): number {
	return textRevealSegments(line, unit).length;
}
