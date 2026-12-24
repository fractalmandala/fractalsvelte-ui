export const IN_VIEW_TAGS = ['h1', 'h2', 'h3', 'h4', 'p', 'div'] as const;
export type InViewTag = (typeof IN_VIEW_TAGS)[number];

export const IN_VIEW_VARIANTS = ['word', 'line', 'blur', 'tracking', 'wipe'] as const;
export type InViewTitleVariant = (typeof IN_VIEW_VARIANTS)[number];

export const IN_VIEW_SPRINGS = ['gentle', 'snappy', 'bouncy', 'stiff', 'slow'] as const;
export type InViewSpring = (typeof IN_VIEW_SPRINGS)[number];

export const IN_VIEW_SPRING_CLASS: Record<InViewSpring, string> = {
	gentle: 'spring-gentle',
	snappy: 'spring-snappy',
	bouncy: 'spring-bouncy',
	stiff: 'spring-stiff',
	slow: 'spring-slow'
};

export type InViewUnit = 'word' | 'line' | 'letter';
export type InViewMode = 'reveal' | 'keyframe';

export interface InViewPlan {
	unit: InViewUnit;
	mode: InViewMode;
	enterClass: string | undefined;
	clip: boolean;
	block: boolean;
	trackingClass: string | undefined;
	gapClass: string | undefined;
}

export const IN_VIEW_VARIANT_PLANS: Record<InViewTitleVariant, InViewPlan> = {
	word: {
		unit: 'word',
		mode: 'reveal',
		enterClass: undefined,
		clip: false,
		block: false,
		trackingClass: undefined,
		gapClass: 'gap-xs'
	},
	line: {
		unit: 'line',
		mode: 'reveal',
		enterClass: 'enter-up',
		clip: false,
		block: true,
		trackingClass: undefined,
		gapClass: undefined
	},
	blur: {
		unit: 'word',
		mode: 'keyframe',
		enterClass: 'enter-blur',
		clip: false,
		block: false,
		trackingClass: undefined,
		gapClass: 'gap-xs'
	},
	tracking: {
		unit: 'letter',
		mode: 'reveal',
		enterClass: 'enter-scale',
		clip: false,
		block: false,
		trackingClass: 'ls-wide-bs',
		gapClass: 'gap-xs'
	},
	wipe: {
		unit: 'line',
		mode: 'reveal',
		enterClass: 'enter-edge-right',
		clip: true,
		block: true,
		trackingClass: undefined,
		gapClass: undefined
	}
};

export const IN_VIEW_DEFAULT_STAGGER = 80;
export const IN_VIEW_NBSP = '\u00A0';

export function inViewWords(text: string): string[] {
	return text.split(' ').filter((word) => word !== '');
}

export function inViewLines(text: string, lines?: string[]): string[] {
	const source = lines && lines.length > 0 ? lines : text.split('\n');
	return source.map((line) => (line === '' ? IN_VIEW_NBSP : line));
}

export function inViewWordGroups(text: string): string[][] {
	return inViewWords(text).map((word) => Array.from(word));
}

export function inViewRevealStateClass(mode: InViewMode, inView: boolean): string {
	if (mode === 'keyframe') return inView ? 'anim-in' : 'reveal';
	return inView ? 'reveal in' : 'reveal';
}
