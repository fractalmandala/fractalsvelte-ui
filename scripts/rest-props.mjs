#!/usr/bin/env node
// Shared detection of pass-through attributes so api.md rows and the gate cannot drift.
// node scripts/rest-props.mjs            -> report
// node scripts/rest-props.mjs --write    -> append the missing rows to api.md
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COMPONENTS_DIR = path.join(ROOT, 'src/lib/components');

function split_source(source) {
	const m = /<script[^>]*>([\s\S]*?)<\/script>/.exec(source);
	return { script: m ? m[1] : '', markup: source.replace(/<script[^>]*>[\s\S]*?<\/script>/g, '') };
}

function spread_hosts(markup) {
	const hosts = [];
	let i = 0;
	while (i < markup.length) {
		const lt = markup.indexOf('<', i);
		if (lt < 0) break;
		if (markup.startsWith('<!--', lt)) {
			const end = markup.indexOf('-->', lt);
			i = end < 0 ? markup.length : end + 3;
			continue;
		}
		if (markup.startsWith('</', lt)) {
			i = lt + 2;
			continue;
		}
		const named = /^([A-Za-z][\w:.-]*)/.exec(markup.slice(lt + 1));
		if (!named) {
			i = lt + 1;
			continue;
		}
		const name = named[1];
		let j = lt + 1 + name.length;
		let depth = 0;
		let quote = null;
		while (j < markup.length) {
			const ch = markup[j];
			if (quote) {
				if (ch === quote) quote = null;
				j++;
				continue;
			}
			if (ch === '"' || ch === "'" || ch === '`') {
				quote = ch;
				j++;
				continue;
			}
			if (ch === '{') {
				if (/^\{\s*\.\.\.\s*\(?\s*restProps\b/.test(markup.slice(j))) hosts.push(name);
				depth++;
				j++;
				continue;
			}
			if (ch === '}') {
				depth--;
				j++;
				continue;
			}
			if (ch === '>' && depth === 0) {
				j++;
				break;
			}
			j++;
		}
		i = j;
	}
	return [...new Set(hosts)];
}

export function accepts_rest_props(source) {
	const { script } = split_source(source);
	return /\.\.\.restProps/.test(script);
}

export function rest_props_row(source) {
	const hosts = spread_hosts(split_source(source).markup);
	const html = hosts.filter((host) => /^[a-z][a-z0-9-]*$/.test(host));
	const target =
		hosts.length === 0 || html.length !== hosts.length
			? 'the element this part renders'
			: `the rendered ${html.map((host) => `\`<${host}>\``).join(' or ')}`;
	return `| \`restProps\` | HTML attributes | \`—\` | Unlisted attributes such as \`id\`, \`name\`, \`aria-*\`, \`data-*\` and \`placeholder\` spread onto ${target}. |`;
}

export function families() {
	return fs
		.readdirSync(COMPONENTS_DIR, { withFileTypes: true })
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name);
}

export function parts_of(family) {
	const dir = path.join(COMPONENTS_DIR, family);
	const index = fs.existsSync(path.join(dir, 'index.ts'))
		? fs.readFileSync(path.join(dir, 'index.ts'), 'utf8')
		: '';
	const ns = /export const (\w+) = \{([\s\S]*?)\} as const/.exec(index);
	if (!ns) return [];
	const out = [];
	for (const part of ns[2].matchAll(/(\w+):\s*(\w+)/g)) {
		const file = path.join(dir, `${part[2]}.svelte`);
		if (!fs.existsSync(file)) continue;
		out.push({ section: `${ns[1]}.${part[1]}`, file, source: fs.readFileSync(file, 'utf8') });
	}
	return out;
}

function insert_row(md, section, row) {
	const lines = md.split('\n');
	const at = lines.findIndex((line) => line.trim() === `## ${section}`);
	if (at < 0) return { changed: false, reason: `no "## ${section}" section` };
	let last = -1;
	for (let i = at + 1; i < lines.length; i++) {
		const line = lines[i];
		if (line.startsWith('## ')) break;
		if (/^\|\s*`?restProps`?\s*\|/.test(line)) return { changed: false, reason: 'row already present' };
		if (line.trim().startsWith('|')) last = i;
	}
	if (last < 0) return { changed: false, reason: 'section has no table' };
	lines.splice(last + 1, 0, row);
	return { changed: true, text: lines.join('\n') };
}

export function insert_rest_props_rows({ write = false } = {}) {
	let missing = 0;
	let written = 0;
	let already = 0;
	const notes = [];

	for (const family of families()) {
		const apiFile = path.join(COMPONENTS_DIR, family, 'api.md');
		let md = fs.existsSync(apiFile) ? fs.readFileSync(apiFile, 'utf8') : '';
		let touched = false;
		for (const part of parts_of(family)) {
			if (!accepts_rest_props(part.source)) continue;
			missing++;
			if (!write) continue;
			const res = insert_row(md, part.section, rest_props_row(part.source));
			if (res.changed) {
				md = res.text;
				touched = true;
				written++;
			} else if (res.reason === 'row already present') {
				already++;
			} else {
				notes.push(`${family}: ${part.section} — ${res.reason}`);
			}
		}
		if (touched) fs.writeFileSync(apiFile, md);
	}

	return { missing, written, already, notes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	const write = process.argv.includes('--write');
	const { missing, written, already, notes } = insert_rest_props_rows({ write });
	console.log(`parts accepting restProps: ${missing}`);
	if (write) console.log(`rows written: ${written}, already documented: ${already}`);
	for (const note of notes) console.log(`problem ${note}`);
	if (notes.length) process.exit(1);
}
