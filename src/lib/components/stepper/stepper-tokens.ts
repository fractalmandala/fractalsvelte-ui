export const STEPPER_STATUSES = ['complete', 'current', 'incomplete', 'error'] as const;
export type StepperStatus = (typeof STEPPER_STATUSES)[number];

export const STEPPER_TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type StepperTone = (typeof STEPPER_TONES)[number];

export const STEPPER_INDICATOR_CLASSES: Record<StepperStatus, string> = {
	complete: '',
	current: 'bg-theme text-inverse border-strong glow',
	incomplete: 'bg-surface text-muted border-strong',
	error: ''
};

export const STEPPER_INDICATOR_TONES: Record<StepperStatus, StepperTone | ''> = {
	complete: 'success',
	current: '',
	incomplete: '',
	error: 'danger'
};

export const STEPPER_TRIGGER_INK: Record<StepperStatus, string> = {
	complete: 'text-primary',
	current: 'text-primary weight-600',
	incomplete: 'text-muted',
	error: 'text-danger'
};

export function stepperStatusOf(input: {
	error: boolean;
	current: boolean;
	completed: boolean;
	past: boolean;
}): StepperStatus {
	if (input.error) return 'error';
	if (input.current) return 'current';
	if (input.completed || input.past) return 'complete';
	return 'incomplete';
}
