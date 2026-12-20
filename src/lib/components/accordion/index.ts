import AccordionContent, { type AccordionContentProps } from './AccordionContent.svelte';
import AccordionHeader, { type AccordionHeaderProps } from './AccordionHeader.svelte';
import AccordionItem, { type AccordionItemProps } from './AccordionItem.svelte';
import AccordionRoot, { type AccordionRootProps } from './AccordionRoot.svelte';
import AccordionTrigger, { type AccordionTriggerProps } from './AccordionTrigger.svelte';

export const Accordion = {
	Root: AccordionRoot,
	Item: AccordionItem,
	Header: AccordionHeader,
	Trigger: AccordionTrigger,
	Content: AccordionContent
} as const;

export type {
	AccordionContentProps,
	AccordionHeaderProps,
	AccordionItemProps,
	AccordionRootProps,
	AccordionTriggerProps
};
