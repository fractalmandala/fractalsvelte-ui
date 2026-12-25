import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'svelte/compiler';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIB = path.join(ROOT, 'src/lib/components');
const ROUTES = path.join(ROOT, 'src/routes/components');
const { demo_snippets } = await import(path.join(ROOT, 'src/workbench/demo-snippets.ts'));

const MAX_LINES = 60;

function run(code) {
	compile(code, { generate: 'client', runes: true, dev: false });
}

const broken = [];
const wants_ts = [];
const long = [];
let snippets = 0;
let stages = 0;

for (const entry of fs.readdirSync(ROUTES, { withFileTypes: true })) {
	if (!entry.isDirectory()) continue;
	const fam = entry.name;
	const md = path.join(LIB, fam, 'demos.md');
	if (!fs.existsSync(md)) continue;
	const page = fs.readFileSync(path.join(ROUTES, fam, '+page.svelte'), 'utf8');
	const shown = [...page.matchAll(/\bdemo="([a-z0-9-]+)"/g)].map((m) => m[1]);
	stages += shown.length;
	const map = demo_snippets(fs.readFileSync(md, 'utf8'));

	for (const id of shown) {
		const code = map.get(id);
		if (!code) {
			broken.push(`${fam}/${id}: NO SNIPPET`);
			continue;
		}
		snippets++;
		const lines = code.split('\n').length;
		if (lines > MAX_LINES) long.push(`${fam}/${id}: ${lines} lines`);
		if (!/@fractaldesign\/fractalsvelte-ui\//.test(code)) long.push(`${fam}/${id}: no package subpath import`);
		try {
			run(code);
			continue;
		} catch (e) {
			const plain = String(e.message).split('\n')[0];
			const ts = code.replace(/^([ \t]*)<script>/m, '$1<script lang="ts">');
			if (ts === code) {
				broken.push(`${fam}/${id}: ${plain}`);
				continue;
			}
			try {
				run(ts);
				wants_ts.push(`${fam}/${id}`);
			} catch (again) {
				broken.push(`${fam}/${id}: ${plain} | with lang="ts": ${String(again.message).split('\n')[0]}`);
			}
		}
	}
}

console.log(`stages ${stages} | snippets ${snippets} | compile failures ${broken.length} | want lang="ts" ${wants_ts.length} | flags ${long.length}`);
for (const b of broken) console.log('  x ' + b);
for (const w of wants_ts) console.log('  ts ' + w);
for (const l of long) console.log('  ~ ' + l);
process.exit(broken.length || wants_ts.length ? 1 : 0);
