import { createContext } from 'svelte';
import type { ControlShape, Gap, Orientation, Size, TextSize } from '../../tokens.js';
import type { StepperStatus, StepperTone } from './stepper-tokens.js';

export interface StepperItemState {
	index: number;
	total: number;
	status: StepperStatus;
	selected: boolean;
	locked: boolean;
}

export interface StepperEntry {
	id: string;
	label: () => string;
	disabled: () => boolean;
	node: () => HTMLElement | null;
}

export interface StepperContextValue {
	orientation: () => Orientation;
	dense: () => boolean;
	linear: () => boolean;
	disabled: () => boolean;
	connectors: () => boolean;
	indicatorSize: () => Size;
	indicatorShape: () => ControlShape;
	textSize: () => TextSize;
	contentGap: () => Gap;
	value: () => number;
	register: (entry: StepperEntry) => () => void;
	indexOf: (id: string) => number;
	count: () => number;
	tabStop: () => number;
	go: (index: number, moveFocus?: boolean) => void;
	stepBy: (delta: number) => void;
	jump: (edge: 'first' | 'last') => void;
}

export interface StepperItemContextValue {
	id: () => string;
	index: () => number;
	total: () => number;
	label: () => string;
	status: () => StepperStatus;
	disabled: () => boolean;
	locked: () => boolean;
	tone: () => StepperTone | '';
	activate: () => void;
	triggerId: () => string;
	contentId: () => string;
	setTriggerNode: (node: HTMLElement | null) => void;
}

export const [getStepperContext, setStepperContext, hasStepperContext] =
	createContext<StepperContextValue>();

export const [getStepperItemContext, setStepperItemContext, hasStepperItemContext] =
	createContext<StepperItemContextValue>();

const FALLBACK_CONTEXT: StepperContextValue = {
	orientation: () => 'horizontal',
	dense: () => false,
	linear: () => false,
	disabled: () => false,
	connectors: () => true,
	indicatorSize: () => 'h-bs',
	indicatorShape: () => 'round',
	textSize: () => 'text-sm',
	contentGap: () => 'gap-sm',
	value: () => 0,
	register: () => () => undefined,
	indexOf: () => -1,
	count: () => 0,
	tabStop: () => 0,
	go: () => undefined,
	stepBy: () => undefined,
	jump: () => undefined
};

const FALLBACK_ITEM_CONTEXT: StepperItemContextValue = {
	id: () => 'stepper-item',
	index: () => 0,
	total: () => 1,
	label: () => '',
	status: () => 'current',
	disabled: () => false,
	locked: () => false,
	tone: () => '',
	activate: () => undefined,
	triggerId: () => 'stepper-trigger',
	contentId: () => 'stepper-content',
	setTriggerNode: () => undefined
};

export function useStepperContext(): StepperContextValue {
	return hasStepperContext() ? getStepperContext() : FALLBACK_CONTEXT;
}

export function useStepperItemContext(): StepperItemContextValue {
	return hasStepperItemContext() ? getStepperItemContext() : FALLBACK_ITEM_CONTEXT;
}
