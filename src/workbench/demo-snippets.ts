const BULLET = /^- `([a-z0-9-]+)`/;
const FENCE = /^\s*(`{3,}|~{3,})\s*([A-Za-z0-9-]*)\s*$/;

export function demo_snippets(markdown: string): Map<string, string> {
	const out = new Map<string, string>();
	let id: string | undefined;
	let open: { mark: string; length: number } | undefined;
	let body: string[] = [];

	for (const line of markdown.split('\n')) {
		const bullet = BULLET.exec(line);
		if (bullet && !open) {
			id = bullet[1];
			open = undefined;
			continue;
		}

		const fence = FENCE.exec(line);
		if (fence) {
			const mark = fence[1][0];
			const length = fence[1].length;
			if (open && mark === open.mark && length >= open.length) {
				const snippet = body.join('\n').trim();
				if (id && snippet) out.set(id, snippet);
				open = undefined;
				body = [];
				continue;
			}
			if (!open && id) {
				open = { mark, length };
				body = [];
				continue;
			}
		}

		if (open) body.push(line);
	}

	return out;
}
