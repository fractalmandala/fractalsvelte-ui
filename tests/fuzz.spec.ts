import { expect, test } from '@playwright/test';
import { demos, load, watch } from './lib.js';

const KEYS = ['Tab', 'Enter', 'Space', 'Escape', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'];

const CANDIDATES =
	'button, [href], input, select, textarea, [tabindex], [role="button"], [role="checkbox"], [role="radio"], [role="tab"], [role="switch"], [role="slider"], [role="combobox"], [role="listbox"], [role="menu"], [role="menuitem"], [role="option"], [role="gridcell"], [role="row"]';

// Links are focusable but never clicked: a demo href is meant to navigate away.
const CLICKABLE =
	'button, input:not([type="file"]), [role="button"], [role="checkbox"], [role="radio"], [role="tab"], [role="switch"], [role="slider"], [role="combobox"], [role="menuitem"], [role="option"]';
for (const { family, route, ids } of demos()) {
	for (const id of ids) {
		test(`${family}/${id} survives keyboard and pointer fuzz`, async ({ page }) => {
			const problems = watch(page);
			await load(page, route);
			const stage = page.locator(`[data-demo="${id}"]`);
			await stage.scrollIntoViewIfNeeded();

			const focus = await stage.evaluate((node: HTMLElement, selector: string) => {
				const controls = [...node.querySelectorAll<HTMLElement>(selector)].filter(
					(el) =>
						!el.closest('[data-usage]') &&
						!el.hasAttribute('disabled') &&
						el.getAttribute('aria-disabled') !== 'true' &&
						el.getAttribute('aria-hidden') !== 'true'
				);
				for (const control of controls) {
					control.focus();
					if (document.activeElement === control) {
						return { total: controls.length, reached: control.tagName.toLowerCase() };
					}
				}
				return { total: controls.length, reached: '' };
			}, CANDIDATES);

			if (focus.total > 0) {
				expect(
					focus.reached,
					`${family}/${id}: none of the ${focus.total} controls in the demo can take focus`
				).not.toBe('');
			}

			for (const key of KEYS) {
				// Enter on a focused demo link navigates by design, so it is not a crash signal.
				if (key === 'Enter' && (await page.evaluate(() => document.activeElement?.tagName)) === 'A') continue;
				await page.keyboard.press(key);
				await page.waitForTimeout(20);
			}

			// Bounded: an open popup covers its own stage, so a stage-wide hover can never
			// become actionable, and the whole 30s budget would go to that one wait.
			const control = page.locator(`[data-demo="${id}"] ${CLICKABLE}`).first();
			await page.mouse.move(4, 4);
			await control.hover({ timeout: 1_500 }).catch(() => {});
			await control.click({ timeout: 1_500 }).catch(() => {});
			await page.waitForTimeout(80);
			await page.keyboard.press('Escape');
			await page.waitForTimeout(80);

			await expect(page.locator(`[data-demo="${id}"]`), `${family}/${id} stage vanished`).toHaveCount(1);
			await expect(page.locator('h1.page-title'), `${family} page title vanished`).toHaveCount(1);
			expect(problems, `${family}/${id} console output`).toEqual([]);
		});
	}
}
