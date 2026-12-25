import { expect, test } from '@playwright/test';
import { demos, load, watch } from './lib.js';

for (const { family, route, ids } of demos()) {
	test(`${family}: all ${ids.length} demos mount clean`, async ({ page }) => {
		const problems = watch(page);
		await load(page, route);

		const heading = page.locator('h1.page-title');
		await expect(heading).toHaveCount(1);
		await expect(heading).not.toHaveText('');

		for (const id of ids) {
			const stage = page.locator(`[data-demo="${id}"]`);
			await expect(stage, `${family}/${id} stage missing`).toHaveCount(1);
			const panel = stage.locator('[data-usage]');
			await expect(panel, `${family}/${id} usage panel missing`).toHaveCount(1);
			await expect(panel.locator('pre'), `${family}/${id} usage snippet missing`).toHaveCount(1);
			await expect(panel.getByRole('button'), `${family}/${id} copy button missing`).toHaveCount(1);
		}

		const colors = await page.$$eval('input[type="color"]', (nodes) =>
			nodes.map((node) => (node as HTMLInputElement).value)
		);
		for (const value of colors) {
			expect(value, `${family} colour input left holding ${JSON.stringify(value)}`).toMatch(/^#[0-9a-f]{6}$/);
		}

		expect(problems, `${family} console output`).toEqual([]);
	});
}
