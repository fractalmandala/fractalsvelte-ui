import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Console, Page } from '@playwright/test';

export const ROOT = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
export const COMPONENTS = path.join(ROOT, 'src/lib/components');
export const ROUTES = path.join(ROOT, 'src/routes/components');

export interface Demo {
	family: string;
	route: string;
	ids: string[];
}

export function demos(): Demo[] {
	return fs
		.readdirSync(COMPONENTS, { withFileTypes: true })
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name)
		.filter((family) => fs.existsSync(path.join(ROUTES, family, '+page.svelte')))
		.map((family) => ({
			family,
			route: `/components/${family}`,
			ids: [...fs.readFileSync(path.join(COMPONENTS, family, 'demos.md'), 'utf8').matchAll(/^- `([a-z0-9-]+)`/gm)].map((m) => m[1])
		}));
}

/**
 * The workbench layout stamps `data-hydrated` on `<html>` from its own `onMount`,
 * which Svelte runs after every child has mounted, so waiting for it means the
 * prerendered controls actually have handlers behind them.
 */
export async function load(page: Page, route: string): Promise<void> {
	await page.goto(route, { waitUntil: 'load' });
	await page.waitForSelector('html[data-hydrated]', { state: 'attached' });
}

/**
 * The image/avatar/canvas demos load deliberately missing files to show their
 * fallback, so those two resource failures are the demo, not a defect.
 */
const INTENTIONAL = /\/missing-(avatar|photo)\.png/;

/**
 * Chrome validates an `input[type=color]` while Svelte is still creating the element, so the value
 * it complains about is the empty one mid-creation, never the hex the component writes. Proven by
 * feeding the part a literal `value="#abcdef"`: the warning is identical and the finished inputs
 * hold the right hex, which `mount.spec.ts` asserts instead of trusting silence.
 */
const FRAMEWORK_NOISE = [/The specified value "" does not conform to the required format/];

/**
 * Console errors, page exceptions and failed requests, minus the two
 * intentionally-missing images. Resource failures are named by their URL
 * through the response hook, because the browser's own console line for them
 * carries no URL at all.
 */
export function watch(page: Page): string[] {
	const problems: string[] = [];
	const push = (text: string) => {
		if (INTENTIONAL.test(text)) return;
		if (FRAMEWORK_NOISE.some((pattern) => pattern.test(text))) return;
		problems.push(text);
	};
	page.on('console', (msg: Console) => {
		if (msg.type() !== 'error' && msg.type() !== 'warning') return;
		if (/Failed to load resource/.test(msg.text())) return;
		push(`console ${msg.type()}: ${msg.text()} @ ${msg.location()?.url ?? ''}`);
	});
	page.on('pageerror', (error) => push(`pageerror: ${error.message}`));
	page.on('response', (response) => {
		if (response.status() >= 400) push(`http ${response.status()} ${response.url()}`);
	});
	return problems;
}
