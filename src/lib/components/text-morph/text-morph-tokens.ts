export const TEXT_MORPH_TAGS = ['span', 'div', 'p', 'strong', 'h1', 'h2', 'h3'] as const;
export type TextMorphTag = (typeof TEXT_MORPH_TAGS)[number];

export const TEXT_MORPH_UNITS = ['char', 'word'] as const;
export type TextMorphUnit = (typeof TEXT_MORPH_UNITS)[number];

export const TEXT_MORPH_ENTERS = [
	'scale',
	'fade',
	'up',
	'down',
	'left',
	'right',
	'blur',
	'edge-top',
	'edge-right',
	'edge-bottom',
	'edge-left'
] as const;
export type TextMorphEnter = (typeof TEXT_MORPH_ENTERS)[number];

export const TEXT_MORPH_SPRINGS = ['gentle', 'snappy', 'bouncy', 'stiff', 'slow'] as const;
export type TextMorphSpring = (typeof TEXT_MORPH_SPRINGS)[number];

export const TEXT_MORPH_ENTER_CLASS: Record<TextMorphEnter, string> = {
	scale: 'enter-scale',
	fade: 'enter-fade',
	up: 'enter-up',
	down: 'enter-down',
	left: 'enter-left',
	right: 'enter-right',
	blur: 'enter-blur',
	'edge-top': 'enter-edge-top',
	'edge-right': 'enter-edge-right',
	'edge-bottom': 'enter-edge-bottom',
	'edge-left': 'enter-edge-left'
};

export const TEXT_MORPH_SPRING_CLASS: Record<TextMorphSpring, string> = {
	gentle: 'spring-gentle',
	snappy: 'spring-snappy',
	bouncy: 'spring-bouncy',
	stiff: 'spring-stiff',
	slow: 'spring-slow'
};

export const TEXT_MORPH_DEFAULT_STAGGER = 60;
export const TEXT_MORPH_DEFAULT_SPRING: TextMorphSpring = 'gentle';
export const TEXT_MORPH_NBSP = '\u00A0';

export function textMorphSegments(text: string, unit: TextMorphUnit): string[] {
	if (unit === 'char') return Array.from(text);
	return text.split(/( )/).filter((piece) => piece !== '');
}
