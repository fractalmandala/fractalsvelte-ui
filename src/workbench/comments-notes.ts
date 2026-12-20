export interface CommentEntry {
	member?: string;
	text: string;
}

export interface CommentSection {
	name: string;
	entries: CommentEntry[];
}

export function parseComments(markdown: string): CommentSection[] {
	const sections: CommentSection[] = [];
	let current: CommentSection | null = null;

	for (const raw of markdown.split('\n')) {
		const line = raw.trim();
		if (line.startsWith('## ')) {
			current = { name: line.slice(3).trim(), entries: [] };
			sections.push(current);
			continue;
		}
		if (!current || !line.startsWith('- ')) continue;
		const body = line.slice(2).trim();
		const match = body.match(/^`([^`]+)`:\s*(.+)$/);
		if (match) {
			current.entries.push({ member: match[1], text: match[2] });
		} else {
			current.entries.push({ text: body });
		}
	}

	return sections;
}
