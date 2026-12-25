import { expect, test, type Locator, type Page } from '@playwright/test';
import { load, watch } from './lib.js';

interface Spec {
	family: string;
	demo: string;
	prove: (page: Page, stage: Locator) => Promise<void>;
}

const SPECS: Spec[] = [
	{
		family: 'dialog',
		demo: 'surfaces',
		async prove(page, stage) {
			await stage.locator('[data-slot="dialog-trigger"]').first().click();
			const dialog = page.locator('[role="dialog"]');
			await expect(dialog, 'dialog never opened').toBeVisible();
			await expect(dialog.locator('[data-slot="dialog-title"]'), 'dialog has no title').toBeVisible();
			await page.keyboard.press('Escape');
			await expect(dialog, 'Escape did not dismiss the dialog').toHaveCount(0);
			await expect(stage.locator('[data-slot="dialog-trigger"]').first(), 'focus never returned').toBeFocused();
		}
	},
	{
		family: 'tabs',
		demo: 'orientations',
		async prove(_page, stage) {
			const tabs = stage.getByRole('tab');
			const count = await tabs.count();
			expect(count, 'tabs demo has fewer than two tabs').toBeGreaterThan(1);
			await tabs.nth(1).click();
			await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
			await tabs.nth(1).press('ArrowRight');
			const selected = await tabs.evaluateAll((nodes) =>
				nodes.findIndex((node) => node.getAttribute('aria-selected') === 'true')
			);
			expect(selected, 'ArrowRight kept the same tab selected').toBe(count > 2 ? 2 : 0);
		}
	},
	{
		family: 'accordion',
		demo: 'single',
		async prove(_page, stage) {
			const triggers = stage.locator('[data-slot="accordion-trigger"]');
			await expect(triggers.nth(0), 'single mode does not open the seeded item').toHaveAttribute(
				'aria-expanded',
				'true'
			);
			await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'false');
			await triggers.nth(1).click();
			await expect(triggers.nth(1), 'second item did not open').toHaveAttribute('aria-expanded', 'true');
			await expect(
				stage.locator('[data-slot="accordion-content"]').nth(1),
				'opened panel content hidden'
			).toBeVisible();
			await expect(triggers.nth(0), 'single mode left two items open').toHaveAttribute('aria-expanded', 'false');
			await triggers.nth(1).click();
			await expect(triggers.nth(1), 'clicking an open item never collapses it').toHaveAttribute(
				'aria-expanded',
				'false'
			);
		}
	},
	{
		family: 'switch',
		demo: 'states',
		async prove(_page, stage) {
			const sw = stage.getByRole('switch').first();
			const before = await sw.getAttribute('aria-checked');
			await sw.click();
			await expect(sw).not.toHaveAttribute('aria-checked', before ?? 'false');
			await sw.press('Space');
			await expect(sw).toHaveAttribute('aria-checked', before ?? 'false');
		}
	},
	{
		family: 'slider',
		demo: 'single',
		async prove(_page, stage) {
			const thumb = stage.locator('[role="slider"]').first();
			await thumb.click({ position: { x: 4, y: 4 } }).catch(() => {});
			const start = Number(await thumb.getAttribute('aria-valuenow'));
			await thumb.focus();
			await thumb.press('ArrowRight');
			const next = Number(await thumb.getAttribute('aria-valuenow'));
			expect(next, 'ArrowRight did not raise the slider value').toBeGreaterThan(start);
			await thumb.press('Home');
			expect(Number(await thumb.getAttribute('aria-valuenow'))).toBe(Number(await thumb.getAttribute('aria-valuemin')));
		}
	},
	{
		family: 'pin-input',
		demo: 'otp-verification',
		async prove(page, stage) {
			const cells = stage.locator('[data-slot="pin-input-cell"]');
			const total = await cells.count();
			expect(total, 'pin demo has no cells').toBe(6);
			const field = stage.locator('input');
			await expect(field, 'pin widget has no input to type into').toHaveCount(1);
			await field.evaluate((node: HTMLInputElement) => node.focus());
			const chars = () =>
				cells.evaluateAll((nodes) =>
					nodes.map((node) =>
						[...node.childNodes]
							.filter((entry) => entry.nodeType === 3)
							.map((entry) => entry.textContent ?? '')
							.join('')
							.trim()
					)
				);
			await page.keyboard.type('1234');
			await page.waitForTimeout(120);
			expect((await chars()).join(''), 'typed digits lost').toBe('1234');
			await expect(stage, 'partial code never reported a wait').toContainText(
				'Waiting for digits (4/6)'
			);
			await page.keyboard.type('56');
			await page.waitForTimeout(150);
			expect((await chars()).join(''), 'complete code never reached the cells').toBe('123456');
			await expect(stage, 'onComplete never reported the code').toContainText('Verified code: 123456');
		}
	},
	{
		family: 'number-field',
		demo: 'quantity',
		async prove(_page, stage) {
			const input = stage.locator('[data-slot="number-field-input"]');
			const before = await input.inputValue();
			await stage.locator('[data-slot="number-field-increment"]').click();
			const after = await input.inputValue();
			expect(after, 'increment left the value alone').not.toBe(before);
			await stage.locator('[data-slot="number-field-decrement"]').click();
			expect(await input.inputValue()).toBe(before);
		}
	},
	{
		family: 'command',
		demo: 'palette',
		async prove(page, stage) {
			const items = stage.locator('[data-slot="command-item"]');
			const all = await items.count();
			expect(all, 'command palette shows no items').toBeGreaterThan(1);
			await stage.locator('[data-slot="command-input"]').fill('zzzz-no-such-command');
			await page.waitForTimeout(150);
			const left = await items.evaluateAll((nodes) => nodes.filter((node) => node.offsetParent !== null).length);
			expect(left, 'filtering did not hide anything').toBeLessThan(all);
			await stage.locator('[data-slot="command-input"]').fill('');
			await page.waitForTimeout(150);
			expect(await items.count(), 'clearing the filter never restored the list').toBe(all);
		}
	},
	{
		family: 'dropdown-menu',
		demo: 'actions-and-groups',
		async prove(page, stage) {
			const trigger = stage.getByRole('button').first();
			await trigger.click();
			const menu = page.locator('[role="menu"]');
			await expect(menu, 'menu never appeared').toBeVisible();
			await page.keyboard.press('ArrowDown');
			const active = await page.evaluate(() => document.activeElement?.getAttribute('role') ?? '');
			expect(active, 'ArrowDown did not move focus into the menu').toBe('menuitem');
			await page.keyboard.press('Escape');
			await expect(menu, 'Escape left the menu open').toHaveCount(0);
		}
	},
	{
		family: 'inline-edit',
		demo: 'title',
		async prove(page, stage) {
			const display = stage.locator('[data-slot="inline-edit-display"]');
			const original = (await display.innerText()).trim();
			await display.click();
			const field = stage.locator('input, textarea');
			await expect(field.first(), 'clicking the display never opened an editor').toBeVisible();
			await field.first().fill('edited by the behaviour spec');
			await page.keyboard.press('Escape');
			await page.waitForTimeout(150);
			expect((await display.innerText()).trim(), 'Escape did not revert the edit').toBe(original);
		}
	},
	{
		family: 'pagination',
		demo: 'basic',
		async prove(_page, stage) {
			const current = stage.locator('[aria-current="page"]');
			const before = (await current.innerText()).trim();
			await stage.locator('[data-slot="pagination-next"]').click();
			const after = (await current.innerText()).trim();
			expect(after, 'next did not advance the current page').not.toBe(before);
			expect(Number(after), 'current page is not numeric').toBe(Number(before) + 1);
			await stage.locator('[data-slot="pagination-prev"]').click();
			expect((await current.innerText()).trim()).toBe(before);
		}
	},
	{
		family: 'tooltip',
		demo: 'sides',
		async prove(page, stage) {
			const trigger = stage.locator('[data-slot="tooltip-trigger"]').first();
			await trigger.hover();
			const tip = page.locator('[role="tooltip"]');
			await expect(tip.first(), 'tooltip never appeared on hover').toBeVisible();
			await page.mouse.move(4, 4);
			await expect(tip, 'tooltip never left when the pointer moved away').toHaveCount(0);
		}
	}
];

for (const { family, demo, prove } of SPECS) {
	test(`${family}/${demo} behaves the way its docs claim`, async ({ page }) => {
		const problems = watch(page);
		await load(page, `/components/${family}`);
		const stage = page.locator(`[data-demo="${demo}"]`);
		await expect(stage, `${family}: no stage for demo ${demo}`).toHaveCount(1);
		await stage.scrollIntoViewIfNeeded();
		await prove(page, stage);
		expect(problems, `${family}/${demo} console output`).toEqual([]);
	});
}
