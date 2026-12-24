import MentionInputEmpty, { type MentionInputEmptyProps } from './MentionInputEmpty.svelte';
import MentionInputField, { type MentionInputFieldProps } from './MentionInputField.svelte';
import MentionInputItem, {
	type MentionInputItemProps,
	type MentionInputItemState
} from './MentionInputItem.svelte';
import MentionInputPopup, { type MentionInputPopupProps } from './MentionInputPopup.svelte';
import MentionInputRoot, { type MentionInputRootProps } from './MentionInputRoot.svelte';

export const MentionInput = {
	Root: MentionInputRoot,
	Field: MentionInputField,
	Popup: MentionInputPopup,
	Item: MentionInputItem,
	Empty: MentionInputEmpty
} as const;

export type {
	MentionInputEmptyProps,
	MentionInputFieldProps,
	MentionInputItemProps,
	MentionInputItemState,
	MentionInputPopupProps,
	MentionInputRootProps
};

export {
	DEFAULT_MENTION_SYMBOLS,
	MENTION_FIELD_PLACEMENTS,
	MENTION_POPUP_MAX_HEIGHTS,
	MENTION_QUERY_LIMIT,
	MENTION_PLACEMENTS,
	mentionPlacementClasses,
	mentionPopupFrame,
	mentionStatus,
	mentionToken,
	mentionTrimLabel,
	type MentionPlacement,
	type MentionPopupMaxHeight,
	type MentionSelection,
	type MentionTriggerMatch
} from './mention-input-tokens.js';
