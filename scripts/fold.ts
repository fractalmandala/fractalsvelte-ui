#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PKG = path.join(ROOT, 'package.json');
const VITE = path.join(ROOT, 'vite.config.ts');
const BARREL = path.join(ROOT, 'src', 'lib', 'index.ts');
const LAYOUT = path.join(ROOT, 'src', 'routes', '+layout.svelte');
const COMPONENTS = path.join(ROOT, 'src', 'lib', 'components');

type Exports = Record<string, unknown>;

interface NavTarget {
	group: string;
	label: string;
}

const NAV: Record<string, NavTarget> = {
	container: { group: 'Wave 9 — Layout Primitives', label: 'Container' },
	grid: { group: 'Wave 9 — Layout Primitives', label: 'Grid' },
	stack: { group: 'Wave 9 — Layout Primitives', label: 'Stack' },
	table: { group: 'Wave 3 — Display & Value', label: 'Table' },
	image: { group: 'Wave 3 — Display & Value', label: 'Image' },
	status: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Status' },
	heading: { group: 'Wave 10 — Typography', label: 'Heading' },
	text: { group: 'Wave 10 — Typography', label: 'Text' },
	code: { group: 'Wave 10 — Typography', label: 'Code' },
	blockquote: { group: 'Wave 10 — Typography', label: 'Blockquote' },
	autocomplete: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Autocomplete' },
	'color-picker': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Color Picker' },
	'search-field': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Search Field' },
	'segmented-control': { group: 'Wave 5 — Menus & Navigation', label: 'Segmented Control' },
	'tag-input': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Tag Input' },
	'file-upload': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'File Upload' },
	'number-field': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Number Field' },
	'password-field': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Password Field' },
	'phone-input': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Phone Input' },
	'hover-card': { group: 'Wave 4 — Overlays & Popups', label: 'Hover Card' },
	menu: { group: 'Wave 5 — Menus & Navigation', label: 'Menu' },
	drawer: { group: 'Wave 4 — Overlays & Popups', label: 'Drawer' },
	toast: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Toast' },
	listbox: { group: 'Wave 6 — Selection & Input', label: 'Listbox' },
	tree: { group: 'Wave 3 — Display & Value', label: 'Tree' },
	skeleton: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Skeleton' },
	carousel: { group: 'Wave 3 — Display & Value', label: 'Carousel' },
	video: { group: 'Wave 3 — Display & Value', label: 'Video' },
	waveform: { group: 'Wave 3 — Display & Value', label: 'Waveform' },
	waterfall: { group: 'Wave 3 — Display & Value', label: 'Waterfall' },
	canvas: { group: 'Wave 3 — Display & Value', label: 'Canvas' },
	'image-cropper': { group: 'Wave 3 — Display & Value', label: 'Image Cropper' },
	'before-after': { group: 'Wave 3 — Display & Value', label: 'Before After' },
	'chip-group': { group: 'Wave 6 — Selection & Input', label: 'Chip Group' },
	resizable: { group: 'Wave 9 — Layout Primitives', label: 'Resizable' },
	'split-button': { group: 'Wave 5 — Menus & Navigation', label: 'Split Button' },
	'copy-button': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Copy Button' },
	'theme-switch': { group: 'Wave 2 — Disclosure & Toggle', label: 'Theme Switch' },
	'shortcut-recorder': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Shortcut Recorder' },
	'swipe-actions': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Swipe Actions' },
	'mention-input': { group: 'Wave 1 — Form & Layout', label: 'Mention Input' },
	'inline-edit': { group: 'Wave 1 — Form & Layout', label: 'Inline Edit' },
	tag: { group: 'Wave 3 — Display & Value', label: 'Tag' },
	'data-table': { group: 'Wave 3 — Display & Value', label: 'Data Table' },
	'animated-counter': { group: 'Wave 3 — Display & Value', label: 'Animated Counter' },
	timeline: { group: 'Wave 3 — Display & Value', label: 'Timeline' },
	flow: { group: 'Wave 3 — Display & Value', label: 'Flow' },
	graphs: { group: 'Wave 3 — Display & Value', label: 'Graphs' },
	frame: { group: 'Wave 9 — Layout Primitives', label: 'Frame' },
	stepper: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Stepper' },
	'empty-state': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Empty State' },
	'notification-center': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Notification Center' },
	'app-shell': { group: 'Wave 5 — Menus & Navigation', label: 'App Shell' },
	header: { group: 'Wave 5 — Menus & Navigation', label: 'Header' },
	'top-nav': { group: 'Wave 5 — Menus & Navigation', label: 'Top Nav' },
	'side-nav': { group: 'Wave 5 — Menus & Navigation', label: 'Side Nav' },
	'bottom-nav': { group: 'Wave 5 — Menus & Navigation', label: 'Bottom Nav' },
	'mobile-nav': { group: 'Wave 5 — Menus & Navigation', label: 'Mobile Nav' },
	breadcrumb: { group: 'Wave 5 — Menus & Navigation', label: 'Breadcrumb' },
	icon: { group: 'Wave 3 — Display & Value', label: 'Icon' },
	stamp: { group: 'Wave 3 — Display & Value', label: 'Stamp' },
	'chat-bubble': { group: 'Wave 3 — Display & Value', label: 'Chat Bubble' },
	banner: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Banner' },
	fader: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Fader' },
	'range-slider': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Range Slider' },
	'rotary-dial': { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'Rotary Dial' },
	xypad: { group: 'Wave 8 — Surfaces, Inputs & Indicators', label: 'XY Pad' },
	'text-morph': { group: 'Wave 10 — Typography', label: 'Text Morph' },
	'text-reveal': { group: 'Wave 10 — Typography', label: 'Text Reveal' },
	'text-shimmer': { group: 'Wave 10 — Typography', label: 'Text Shimmer' },
	'in-view-title': { group: 'Wave 10 — Typography', label: 'In View Title' }
};

function familyEntry(name: string): Record<string, string> {
	return {
		types: `./dist/components/${name}/index.d.ts`,
		svelte: `./dist/components/${name}/index.js`,
		default: `./dist/components/${name}/index.js`
	};
}

function orderExports(exports: Exports): Exports {
	const keys = Object.keys(exports);
	const families = keys.filter((k) => k !== '.' && k !== './tokens' && k !== './package.json').sort();
	const out: Exports = {};
	if (exports['.'] !== undefined) out['.'] = exports['.'];
	if (exports['./tokens'] !== undefined) out['./tokens'] = exports['./tokens'];
	for (const k of families) out[k] = exports[k];
	if (exports['./package.json'] !== undefined) out['./package.json'] = exports['./package.json'];
	return out;
}

function foldExports(names: string[]): string {
	const raw = fs.readFileSync(PKG, 'utf8');
	const pkg = JSON.parse(raw) as { exports?: Exports };
	const exports: Exports = pkg.exports ?? {};
	const added: string[] = [];
	for (const n of names) {
		const key = `./${n}`;
		if (exports[key] === undefined) {
			exports[key] = familyEntry(n);
			added.push(n);
		}
	}
	if (added.length === 0) return 'exports: nothing to add';
	pkg.exports = orderExports(exports);
	fs.writeFileSync(PKG, JSON.stringify(pkg, null, '\t') + '\n');
	return `exports: added ${added.join(' ')}`;
}

function foldAliases(names: string[]): string {
	const raw = fs.readFileSync(VITE, 'utf8');
	const missing = names.filter((n) => !raw.includes(`'@fractaldesign/fractalsvelte-ui/${n}'`));
	if (missing.length === 0) return 'vite: nothing to add';
	const lines = missing.map(
		(n) => `\t\t\t\t'@fractaldesign/fractalsvelte-ui/${n}': 'src/lib/components/${n}/index.ts',`
	);
	const anchor = `\t\t\t\t'@fractaldesign/fractalsvelte-ui/accordion'`;
	if (!raw.includes(anchor)) throw new Error('vite alias anchor for accordion not found');
	fs.writeFileSync(VITE, raw.replace(anchor, `${lines.join('\n')}\n${anchor}`));
	return `vite: added ${missing.join(' ')}`;
}

function foldNav(names: string[]): string {
	const raw = fs.readFileSync(LAYOUT, 'utf8');
	const added: string[] = [];
	const unknown: string[] = [];
	let doc = raw;
	for (const n of names) {
		const target = NAV[n];
		if (!target) {
			unknown.push(n);
			continue;
		}
		if (doc.includes(`href: '/components/${n}'`)) continue;
		const groupAt = doc.indexOf(`label: '${target.group}'`);
		if (groupAt < 0) {
			console.error(`nav: group not found: ${target.group}`);
			continue;
		}
		const itemsOpen = doc.indexOf('items: [', groupAt);
		const itemsClose = doc.indexOf(']', itemsOpen);
		if (itemsOpen < 0 || itemsClose < 0) {
			console.error(`nav: could not bound items for ${target.group}`);
			continue;
		}
		const lastEntry = doc.lastIndexOf('}', itemsClose);
		if (lastEntry < itemsOpen) {
			console.error(`nav: empty items array in ${target.group}; refusing to inject`);
			continue;
		}
		const cut = lastEntry + 1;
		doc = `${doc.slice(0, cut)},\n\t\t\t\t{ label: '${target.label}', href: '/components/${n}' }${doc.slice(cut)}`;
		added.push(n);
	}
	if (unknown.length) console.error(`nav: no NAV entry for ${unknown.join(' ')}`);
	if (added.length === 0) return 'nav: nothing to add';
	fs.writeFileSync(LAYOUT, doc);
	return `nav: added ${added.join(' ')}`;
}

const argv = process.argv.slice(2);
if (argv.length === 0) {
	console.error('usage: node scripts/fold.ts [--pre] <family> [...families]');
	process.exit(1);
}

const pre = argv.includes('--pre');
const families = argv.filter((name) => {
	if (name.startsWith('--')) return false;
	if (!pre && !fs.existsSync(path.join(COMPONENTS, name, 'index.ts'))) {
		console.error(`skip ${name}: no src/lib/components/${name}/index.ts`);
		return false;
	}
	return true;
});

console.log(foldExports(families));
console.log(foldAliases(families));
console.log(foldNav(families));
console.log(
	`barrel: ${families.length} family(s) — append explicit named export lines manually; no wildcard.`
);
