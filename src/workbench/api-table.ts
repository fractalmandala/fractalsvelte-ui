export interface ApiRow {
	prop: string;
	values: string;
	defaultValue: string;
	description: string;
}

export interface ApiSection {
	name: string;
	rows: ApiRow[];
}

function splitCells(line: string): string[] {
	const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
	return trimmed.split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, '|').replace(/`/g, ''));
}

export function parseApi(source: string): ApiSection[] {
	const sections: ApiSection[] = [];
	let current: ApiSection | null = null;
	let headerSeen = false;
	for (const line of source.split('\n')) {
		if (line.startsWith('## ')) {
			current = { name: line.slice(3).trim(), rows: [] };
			sections.push(current);
			headerSeen = false;
			continue;
		}
		if (!current || !line.trim().startsWith('|')) continue;
		if (!headerSeen) {
			headerSeen = true;
			continue;
		}
		if (/^\|?\s*:?-{3,}/.test(line.trim())) continue;
		const [prop = '', values = '', defaultValue = '', description = ''] = splitCells(line);
		current.rows.push({ prop, values, defaultValue, description });
	}
	return sections;
}
