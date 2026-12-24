export const BOTTOM_NAV_DISTRIBUTIONS = ['spread', 'center', 'start'] as const;
export type BottomNavDistribution = (typeof BOTTOM_NAV_DISTRIBUTIONS)[number];
export const defaultBottomNavDistribution: BottomNavDistribution = 'spread';

export const BOTTOM_NAV_DISTRIBUTION_CLASS: Record<BottomNavDistribution, string> = {
	spread: 'xaround',
	center: 'xcenter',
	start: 'xleft'
};

export const BOTTOM_NAV_BADGE_TONES = ['neutral', 'danger'] as const;
export type BottomNavBadgeTone = (typeof BOTTOM_NAV_BADGE_TONES)[number];
export const defaultBottomNavBadgeTone: BottomNavBadgeTone = 'neutral';

export const BOTTOM_NAV_BADGE_TONE_CLASS: Record<BottomNavBadgeTone, string> = {
	neutral: 'bg-panel text-secondary',
	danger: 'bg-danger text-white'
};
