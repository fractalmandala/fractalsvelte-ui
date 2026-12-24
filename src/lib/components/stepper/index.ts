import StepperContent, { type StepperContentProps } from './StepperContent.svelte';
import StepperIndicator, { type StepperIndicatorProps } from './StepperIndicator.svelte';
import StepperRoot, { type StepperRootProps } from './StepperRoot.svelte';
import StepperStep, { type StepperStepProps } from './StepperStep.svelte';
import StepperTrigger, { type StepperTriggerProps } from './StepperTrigger.svelte';
import type { StepperItemState } from './context.js';

export const Stepper = {
	Root: StepperRoot,
	Step: StepperStep,
	Trigger: StepperTrigger,
	Indicator: StepperIndicator,
	Content: StepperContent
} as const;

export type {
	StepperContentProps,
	StepperIndicatorProps,
	StepperItemState,
	StepperRootProps,
	StepperStepProps,
	StepperTriggerProps
};

export {
	STEPPER_STATUSES,
	STEPPER_TONES,
	type StepperStatus,
	type StepperTone
} from './stepper-tokens.js';
