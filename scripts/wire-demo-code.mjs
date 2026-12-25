import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.argv[2] ?? '.';
const ROUTES = path.join(ROOT, 'src/routes/components');
const LIB = path.join(ROOT, 'src/lib/components');

/** The opening tag starting at `from`, read to the `>` that closes it (quotes and braces nested). */
function opening_tag(src, from) {
	let depth = 0;
	let quote = '';
	for (let i = from; i < src.length; i++) {
		const c = src[i];
		if (quote) {
			if (c === quote) quote = '';
			continue;
		}
		if (c === '"' || c === "'") quote = c;
		else if (c === '{') depth++;
		else if (c === '}') depth--;
		else if (c === '>' && depth === 0) return { text: src.slice(from, i + 1), end: i + 1 };
	}
	return null;
}

let pages = 0;
let stages = 0;
const notes = [];

for (const family of fs.readdirSync(ROUTES)) {
	const file = path.join(ROUTES, family, '+page.svelte');
	if (!fs.existsSync(file)) continue;
	if (!fs.existsSync(path.join(LIB, family, 'demos.md'))) {
		notes.push(`${family}: no demos.md`);
		continue;
	}

	let src = fs.readFileSync(file, 'utf8');
	const out = [];
	let cursor = 0;
	let wired = 0;

	while (true) {
		const at = src.indexOf('<PreviewStage', cursor);
		if (at < 0) break;
		const tag = opening_tag(src, at);
		if (!tag) {
			notes.push(`${family}: unterminated <PreviewStage at ${at}`);
			break;
		}
		const attr = /demo="([a-z0-9-]+)"/.exec(tag.text);
		let next = tag.text;
		if (!attr) notes.push(`${family}: <PreviewStage without demo= at ${at}`);
		else if (!next.includes('demos={demos}')) {
			const alone = /^[ \t]*demo="[a-z0-9-]+"[ \t]*$/m.test(next);
			next = alone
				? next.replace(/^([ \t]*)demo="[a-z0-9-]+"[ \t]*$/m, (line, ind) =>
						`${ind}demo="${attr[1]}"\n${ind}demos={demos}`
				  )
				: next.replace(attr[0], `${attr[0]} demos={demos}`);
			wired++;
		} else wired++;
		out.push(src.slice(cursor, at), next);
		cursor = tag.end;
	}
	out.push(src.slice(cursor));
	src = out.join('');

	const import_line = `	import demos from '../../../lib/components/${family}/demos.md?raw';`;
	if (!src.includes(import_line)) {
		const anchor = new RegExp(
			`^\\t*import comments from '\\.\\./\\.\\./\\.\\./lib/components/${family}/comments\\.md\\?raw';$`,
			'm'
		);
		if (anchor.test(src)) src = src.replace(anchor, (line) => `${line}\n${import_line}`);
		else notes.push(`${family}: no comments.md?raw import to anchor on`);
	}

	fs.writeFileSync(file, src);
	pages++;
	stages += wired;
}

console.log(`wired ${pages} pages, ${stages} stages`);
for (const n of notes) console.log('   note ' + n);
