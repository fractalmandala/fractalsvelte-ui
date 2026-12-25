import { expect, test } from '@playwright/test';
import { demos, load, watch } from './lib.js';

for (const { family, route, ids } of demos()) {
	test(`${family}: every Copy button writes its snippet to the clipboard`, async ({ context, page }) => {
		await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://127.0.0.1:4173' });
		const problems = watch(page);
		await load(page, route);

		for (const id of ids) {
			const stage = page.locator(`[data-demo="${id}"]`);
			const panel = stage.locator('[data-usage]');
			const snippet = (await panel.locator('pre').innerText()).trim();
			expect(snippet.length, `${family}/${id} empty snippet`).toBeGreaterThan(0);

			const copy = panel.getByRole('button');
			await expect(copy, `${family}/${id} copy button missing`).toHaveCount(1);
			await expect(copy).toHaveAccessibleName('Copy');
			await copy.click();
			await expect(copy).toHaveAccessibleName('Copied');
			expect(await page.evaluate(() => navigator.clipboard.readText()), `${family}/${id} clipboard`).toBe(snippet);
			await expect(copy).toHaveAccessibleName('Copy', { timeout: 5_000 });
		}

		expect(problems, `${family} console output`).toEqual([]);
	});
}
