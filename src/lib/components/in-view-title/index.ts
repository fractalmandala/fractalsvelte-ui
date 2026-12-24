import InViewTitleRoot, { type InViewTitleRootProps } from './InViewTitleRoot.svelte';
import InViewTitleSegment, { type InViewTitleSegmentProps } from './InViewTitleSegment.svelte';
import {
	IN_VIEW_DEFAULT_STAGGER,
	IN_VIEW_SPRINGS,
	IN_VIEW_TAGS,
	IN_VIEW_VARIANTS,
	inViewLines,
	inViewWordGroups,
	inViewWords,
	IN_VIEW_NBSP,
	inViewRevealStateClass,
	IN_VIEW_SPRING_CLASS,
	IN_VIEW_VARIANT_PLANS
} from './in-view-title-tokens.js';
import type {
	InViewPlan,
	InViewSpring,
	InViewTag,
	InViewTitleVariant,
	InViewUnit
} from './in-view-title-tokens.js';
import {
	createInViewController,
	DEFAULT_IN_VIEW_OPTIONS,
	type InViewOptions
} from './in-view-controller.svelte.js';
import type { InViewController } from './in-view-controller.svelte.js';

export const InViewTitle = {
	Root: InViewTitleRoot,
	Segment: InViewTitleSegment
} as const;

export {
	createInViewController,
	DEFAULT_IN_VIEW_OPTIONS,
	IN_VIEW_DEFAULT_STAGGER,
	IN_VIEW_SPRINGS,
	IN_VIEW_TAGS,
	IN_VIEW_VARIANTS,
	inViewLines,
	inViewWordGroups,
	inViewWords,
	IN_VIEW_NBSP,
	inViewRevealStateClass,
	IN_VIEW_SPRING_CLASS,
	IN_VIEW_VARIANT_PLANS
};
export type {
	InViewOptions,
	InViewPlan,
	InViewSpring,
	InViewTag,
	InViewController,
	InViewTitleRootProps,
	InViewTitleSegmentProps,
	InViewTitleVariant,
	InViewUnit
};
