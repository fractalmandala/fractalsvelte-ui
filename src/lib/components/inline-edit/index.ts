import InlineEditActions, { type InlineEditActionsProps } from './InlineEditActions.svelte';
import InlineEditDisplay, { type InlineEditDisplayProps } from './InlineEditDisplay.svelte';
import InlineEditField, { type InlineEditFieldProps } from './InlineEditField.svelte';
import InlineEditMessage, { type InlineEditMessageProps } from './InlineEditMessage.svelte';
import InlineEditRoot, { type InlineEditRootProps } from './InlineEditRoot.svelte';

export const InlineEdit = {
	Root: InlineEditRoot,
	Display: InlineEditDisplay,
	Field: InlineEditField,
	Actions: InlineEditActions,
	Message: InlineEditMessage
} as const;

export type {
	InlineEditActionsProps,
	InlineEditDisplayProps,
	InlineEditFieldProps,
	InlineEditMessageProps,
	InlineEditRootProps
};

export {
	INLINE_EDIT_BLURS,
	INLINE_EDIT_CARET_MODES,
	INLINE_EDIT_PHASES,
	INLINE_EDIT_VARIANTS,
	inlineEditPhaseText,
	inlineEditVariantClasses,
	type InlineEditBlur,
	type InlineEditCaretMode,
	type InlineEditPhase,
	type InlineEditVariant
} from './inline-edit-tokens.js';
export type { InlineEditContextValue } from './context.js';
