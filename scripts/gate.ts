#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT, 'src');
const LIB_DIR = path.join(SRC_DIR, 'lib');
const COMPONENTS_DIR = path.join(LIB_DIR, 'components');

const REQUIRE_COMPLETE = process.argv.includes('--complete');

const registryPath = path.join(ROOT, 'registry.mjs');
if (!fs.existsSync(registryPath)) {
	console.error('Missing registry.mjs at repo root; the family contract is required.');
	process.exit(1);
}
const { registry, aliasToFamily, dropped } = await import(registryPath);

const { demo_snippets } = await import(path.join(SRC_DIR, 'workbench/demo-snippets.ts'));
const { accepts_rest_props } = await import(path.join(ROOT, 'scripts/rest-props.mjs'));

const familyDirs = fs.existsSync(COMPONENTS_DIR)
	? fs.readdirSync(COMPONENTS_DIR, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
	: [];
const dirSet = new Set(familyDirs);

const errors: string[] = [];

function walk(dir: string, out: string[] = []): string[] {
	if (!fs.existsSync(dir)) return out;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (entry.name === 'node_modules' || entry.name === '.svelte-kit' || entry.name === 'dist') {
			continue;
		}
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full, out);
		else out.push(full);
	}
	return out;
}

function rel(file: string): string {
	return path.relative(ROOT, file);
}

function stripScriptBlocks(source: string): string {
	return source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
}

function loadRegistryClasses(): Set<string> {
	const candidates = [
		path.join(ROOT, 'node_modules', '@fractaldesign', 'fractalstyler', 'registry.json'),
		path.resolve(ROOT, '..', 'fractalstyler', 'registry.json')
	];
	const found = candidates.find((candidate) => fs.existsSync(candidate));
	if (!found) {
		throw new Error('Could not locate fractalstyler registry.json');
	}
	const rows = JSON.parse(fs.readFileSync(found, 'utf8')) as Array<{ class?: string }>;
	const set = new Set<string>();
	for (const row of rows) {
		if (row.class?.startsWith('.')) {
			set.add(row.class.slice(1));
		}
	}
	return set;
}

function extractClassArrayStrings(markup: string): string[] {
	const tokens: string[] = [];
	const needle = /\bclass\s*=\s*\{/g;
	let match: RegExpExecArray | null;
	while ((match = needle.exec(markup)) !== null) {
		let idx = match.index + match[0].length;
		let depth = 1;
		let quote: string | null = null;
		const start = idx;
		while (idx < markup.length && depth > 0) {
			const ch = markup[idx];
			const prev = idx > 0 ? markup[idx - 1] : '';
			if (quote) {
				if (ch === quote && prev !== '\\') quote = null;
			} else {
				if (ch === "'" || ch === '"' || ch === '`') {
					quote = ch;
				} else if (ch === '{') {
					depth++;
				} else if (ch === '}') {
					depth--;
				}
			}
			idx++;
		}
		const expr = markup.slice(start, idx - 1).replace(/(?:===?|!==?)\s*(['"])[^'"\\]*\1/g, '');
		for (const strMatch of expr.matchAll(/(['"])([^'"\\]*(?:\\.[^'"\\]*)*)\1/g)) {
			for (const cls of strMatch[2].split(/\s+/)) {
				if (cls) tokens.push(cls);
			}
		}
	}
	return tokens;
}

function extractQuotedClassStrings(markup: string): string[] {
	const tokens: string[] = [];
	for (const match of markup.matchAll(/\sclass\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
		const raw = match[1] ?? match[2] ?? '';
		for (const cls of raw.split(/\s+/)) {
			if (cls && !/[{()}]/.test(cls)) tokens.push(cls);
		}
	}
	return tokens;
}

const registryClasses = loadRegistryClasses();

// 1. Zero CSS/Sass files in src/lib/
for (const file of walk(LIB_DIR)) {
	if (/\.(css|scss|sass)$/i.test(file)) {
		errors.push(`[zero-css] Stylesheet forbidden in src/lib: ${rel(file)}`);
	}
}

// 2 & 3. Zero <style>, style=, style:, <svg>, and closed-world class check in src/
for (const file of walk(SRC_DIR)) {
	if (!/\.(svelte|html)$/.test(file)) continue;
	const source = fs.readFileSync(file, 'utf8');
	const rPath = rel(file);

	if (/<style[\s>]/i.test(source)) {
		errors.push(`[no-style-block] <style> block forbidden: ${rPath}`);
	}

	const markup = file.endsWith('.svelte') ? stripScriptBlocks(source) : source;
	if (/\sstyle\s*=/.test(markup) || /\sstyle:[a-zA-Z0-9_-]+/.test(markup)) {
		errors.push(`[no-inline-style] style=/style: attribute forbidden: ${rPath}`);
	}
	if (/<svg[\s>]/i.test(markup)) {
		errors.push(`[no-inline-svg] <svg> forbidden; use @fractaldesign/icons: ${rPath}`);
	}

	if (file.endsWith('.svelte')) {
		if (/\sclass:list\b/.test(markup)) {
			errors.push(`[no-class-list] Use class={[...]} instead of class:list: ${rPath}`);
		}
		const classes = [...extractQuotedClassStrings(markup), ...extractClassArrayStrings(markup)];
		for (const cls of classes) {
			if (!registryClasses.has(cls)) {
				errors.push(`[unknown-class] Class ".${cls}" is not in fractalstyler registry.json (${rPath})`);
			}
		}
	}
}

// Also validate static class literals inside src/lib/internal/button-props.ts
const buttonPropsFile = path.join(LIB_DIR, 'internal', 'button-props.ts');
if (fs.existsSync(buttonPropsFile)) {
	const bpSource = fs.readFileSync(buttonPropsFile, 'utf8');
	const fnMatch = bpSource.match(/function buildButtonClasses[\s\S]*?\n\}/);
	if (fnMatch) {
		for (const strMatch of fnMatch[0].matchAll(/'([^']+)'/g)) {
			for (const cls of strMatch[1].split(/\s+/)) {
				if (cls && !registryClasses.has(cls)) {
					errors.push(`[unknown-class] Class ".${cls}" in button-props.ts is not in registry.json`);
				}
			}
		}
	}
}

// 4. Component subpath & barrel parity
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as {
	exports?: Record<string, unknown>;
};
const exportsMap = pkg.exports ?? {};

if (fs.existsSync(COMPONENTS_DIR)) {
	for (const entry of fs.readdirSync(COMPONENTS_DIR, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue;
		const idxFile = path.join(COMPONENTS_DIR, entry.name, 'index.ts');
		if (!fs.existsSync(idxFile)) {
			errors.push(`[barrel] Missing index.ts in src/lib/components/${entry.name}/`);
		}
		const subpath = `./${entry.name}`;
		if (!(subpath in exportsMap)) {
			errors.push(`[exports] Missing "${subpath}" subpath export in package.json`);
		}
	}
}

// 5. Relative imports only inside src/lib/
for (const file of walk(LIB_DIR)) {
	if (!/\.(ts|js|svelte)$/.test(file)) continue;
	const source = fs.readFileSync(file, 'utf8');
	if (/from\s+['"]\$(lib|app)\b/.test(source) || /import\s+['"]\$(lib|app)\b/.test(source)) {
		errors.push(`[relative-imports] Forbidden $lib/$app import in ${rel(file)}; use relative imports`);
	}
}

// 6. No comments anywhere in src/; documentation lives in comments.md beside the component
for (const file of walk(SRC_DIR)) {
	if (!/\.(svelte|ts|js)$/.test(file)) continue;
	const lines = fs.readFileSync(file, 'utf8').split('\n');
	lines.forEach((line, index) => {
		if (/(?<=^|\s)\/\*|\*\/|<!--|(?<![:\w'"`])\/\/(?!\/)/.test(line)) {
			errors.push(`[no-comments] Comment forbidden, move it to comments.md: ${rel(file)}:${index + 1}`);
		}
	});
}

// 7. Every component documents itself: api.md, demos.md, and a demo page that shows both
const ROUTES_DIR = path.join(SRC_DIR, 'routes', 'components');
const NO_ROUTE = new Set(['provider']);

function splitTopLevel(body: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let quote: string | null = null;
	let current = '';
	for (const ch of body) {
		if (quote) {
			current += ch;
			if (ch === quote) quote = null;
			continue;
		}
		if (ch === "'" || ch === '"' || ch === '`') {
			quote = ch;
			current += ch;
			continue;
		}
		if ('([{'.includes(ch)) depth++;
		if (')]}'.includes(ch)) depth--;
		if (ch === ',' && depth === 0) {
			parts.push(current);
			current = '';
			continue;
		}
		current += ch;
	}
	if (current.trim()) parts.push(current);
	return parts;
}

function destructuredProps(svelteSource: string): string[] {
	const script = svelteSource.match(/<script[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? '';
	const start = script.search(/let\s*\{/);
	if (start < 0) return [];
	const open = script.indexOf('{', start);
	let depth = 0;
	let end = open;
	for (let i = open; i < script.length; i++) {
		if (script[i] === '{') depth++;
		if (script[i] === '}') {
			depth--;
			if (depth === 0) {
				end = i;
				break;
			}
		}
	}
	const names: string[] = [];
	for (const part of splitTopLevel(script.slice(open + 1, end))) {
		const text = part.trim();
		if (!text || text.startsWith('...')) continue;
		const key = text.split('=')[0].split(':')[0].trim();
		if (key) names.push(key);
	}
	return names;
}

function apiSections(md: string): Map<string, Map<string, string[]>> {
	const sections = new Map<string, Map<string, string[]>>();
	let current: Map<string, string[]> | null = null;
	let headerSeen = false;
	for (const line of md.split('\n')) {
		if (line.startsWith('## ')) {
			current = new Map();
			sections.set(line.slice(3).trim(), current);
			headerSeen = false;
			continue;
		}
		if (!current || !line.trim().startsWith('|')) continue;
		if (!headerSeen) {
			headerSeen = true;
			continue;
		}
		if (/^\|?\s*:?-{3,}/.test(line.trim())) continue;
		const cells = line
			.trim()
			.replace(/^\|/, '')
			.replace(/\|$/, '')
			.split(/(?<!\\)\|/)
			.map((cell) => cell.trim());
		current.set(cells[0].replace(/`/g, ''), cells);
	}
	return sections;
}

if (fs.existsSync(COMPONENTS_DIR)) {
	for (const entry of fs.readdirSync(COMPONENTS_DIR, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue;
		const name = entry.name;
		const dir = path.join(COMPONENTS_DIR, name);
		const apiFile = path.join(dir, 'api.md');
		const demosFile = path.join(dir, 'demos.md');
		const commentsFile = path.join(dir, 'comments.md');

		if (!fs.existsSync(commentsFile)) {
			errors.push(`[comments] Missing comments.md in src/lib/components/${name}/`);
		}
		if (!fs.existsSync(demosFile)) {
			errors.push(`[demos] Missing demos.md in src/lib/components/${name}/`);
		}
		if (!fs.existsSync(apiFile)) {
			errors.push(`[api] Missing api.md in src/lib/components/${name}/`);
		} else {
			const sections = apiSections(fs.readFileSync(apiFile, 'utf8'));
			const indexSource = fs.readFileSync(path.join(dir, 'index.ts'), 'utf8');
			const nsMatch = indexSource.match(/export const (\w+) = \{([\s\S]*?)\} as const/);
			if (nsMatch) {
				for (const part of nsMatch[2].matchAll(/(\w+):\s*(\w+)/g)) {
					const sectionName = `${nsMatch[1]}.${part[1]}`;
					const section = sections.get(sectionName);
					if (!section) {
						errors.push(`[api] ${name}/api.md has no "## ${sectionName}" section`);
						continue;
					}
					const partFile = path.join(dir, `${part[2]}.svelte`);
					if (!fs.existsSync(partFile)) continue;
					const partSource = fs.readFileSync(partFile, 'utf8');
					for (const prop of destructuredProps(partSource)) {
						if (!section.has(prop)) {
							errors.push(`[api] ${name}/api.md "${sectionName}" is missing a row for prop "${prop}"`);
						}
					}
					if (accepts_rest_props(partSource) && !section.has('restProps')) {
						errors.push(`[api] ${name}/api.md "${sectionName}" spreads restProps onto its element, so it needs a restProps row (node scripts/rest-props.mjs --write)`);
					}
					if (!accepts_rest_props(partSource) && section.has('restProps')) {
						errors.push(`[api] ${name}/api.md "${sectionName}" documents restProps but the part spreads none`);
					}
					for (const [prop, cells] of section) {
						if (cells.length < 4 || cells.slice(0, 4).some((cell) => cell === '')) {
							errors.push(`[api] ${name}/api.md "${sectionName}" row "${prop}" needs Prop, Values, Default and Description`);
						}
					}
				}
			}
		}

		if (NO_ROUTE.has(name)) continue;
		const pageFile = path.join(ROUTES_DIR, name, '+page.svelte');
		if (!fs.existsSync(pageFile)) {
			errors.push(`[demos] Missing demo page src/routes/components/${name}/+page.svelte`);
			continue;
		}
		const page = fs.readFileSync(pageFile, 'utf8');
		if (!page.includes(`/${name}/api.md?raw`) || !page.includes('<ApiReference')) {
			errors.push(`[api] ${name} demo page must import ${name}/api.md?raw and render <ApiReference />`);
		}
		if (fs.existsSync(demosFile)) {
			const demosSource = fs.readFileSync(demosFile, 'utf8');
			const wanted = [...demosSource.matchAll(/^- `([a-z0-9-]+)`/gm)].map((m) => m[1]);
			const shown = [...page.matchAll(/\bdemo="([a-z0-9-]+)"/g)].map((m) => m[1]);
			if (wanted.length === 0) errors.push(`[demos] ${name}/demos.md lists no demos`);
			for (const id of wanted) {
				if (!shown.includes(id)) errors.push(`[demos] ${name} demo page does not show "${id}" from demos.md`);
			}
			for (const id of shown) {
				if (!wanted.includes(id)) errors.push(`[demos] ${name} demo page shows "${id}" which is not in demos.md`);
			}

			const snippets: Map<string, string> = demo_snippets(demosSource);
			for (const id of wanted) {
				if (!snippets.get(id)) {
					errors.push(`[usage] ${name}/demos.md has no fenced usage snippet for "${id}"`);
				}
			}
			for (const id of snippets.keys()) {
				if (!wanted.includes(id)) errors.push(`[usage] ${name}/demos.md snippets an unknown demo "${id}"`);
			}
			if (!page.includes(`/${name}/demos.md?raw`) || !page.includes('demos={demos}')) {
				errors.push(`[usage] ${name} demo page must import demos.md?raw and pass demos={demos} to each stage`);
			}
		}
	}
}

const canonicalNames = new Set(registry.map((f: { name: string }) => f.name));

// 8. Registry coverage: src/lib/components must match registry.mjs exactly.
for (const dir of familyDirs) {
	if (canonicalNames.has(dir)) continue;
	const canonical = aliasToFamily[dir];
	if (canonical) {
		errors.push(`[registry] src/lib/components/${dir}/ uses a retired name; the canonical family is "${canonical}"`);
	} else if (dropped[dir]) {
		errors.push(`[registry] src/lib/components/${dir}/ is excluded from the contract: ${dropped[dir]}`);
	} else {
		errors.push(`[registry] src/lib/components/${dir}/ is not in registry.mjs; add the family or retire the folder`);
	}
}

const pendingDom = registry.filter((f: { name: string }) => !dirSet.has(f.name)).map((f: { name: string }) => f.name);

if (REQUIRE_COMPLETE) {
	for (const name of pendingDom) {
		errors.push(`[registry] --complete: family "${name}" has no src/lib/components/${name}/ implementation`);
	}
}

for (const f of registry) {
	const dir = dirSet.has(f.name) ? f.name : Object.keys(aliasToFamily).find((a) => aliasToFamily[a] === f.name && dirSet.has(a));
	if (dir && dir !== f.name) {
		errors.push(`[registry] "${f.name}" is implemented under the folder "${dir}"; rename the folder to the canonical name`);
	}
}

if (errors.length > 0) {
	console.error(`\nfractalsvelte-ui gate failed (${errors.length} violation${errors.length === 1 ? '' : 's'}):\n`);
	for (const err of errors) {
		console.error(`  - ${err}`);
	}
	console.error('');
	process.exit(1);
}

console.log(`✓ fractalsvelte-ui gate passed — zero CSS, classes verified, subpaths valid, no comments, api.md (every prop and every restProps pass-through), demos.md, comments.md and a usage snippet per demo.`);
console.log(`  registry: ${registry.length - pendingDom.length}/${registry.length} families implemented, ${pendingDom.length} pending.`);
if (pendingDom.length) console.log(`  pending: ${pendingDom.join(' ')}`);
