import type { Tone } from '../tokens.js';

export const TONE_BG_CLASS: Record<Tone, string> = {
	neutral: 'bg-button',
	info: 'bg-info',
	success: 'bg-success',
	warning: 'bg-warning',
	danger: 'bg-danger'
};

export const TONE_TEXT_CLASS: Record<Tone, string> = {
	neutral: 'text-primary',
	info: 'text-info',
	success: 'text-success',
	warning: 'text-warning',
	danger: 'text-danger'
};
