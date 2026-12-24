export function isValidHexColor(input: string): boolean {
	return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(input.trim());
}

export function normalizeHexColor(input: string): string | null {
	const raw = input.trim().toLowerCase();
	const full = /^#[0-9a-f]{6}$/.test(raw);
	if (full) return raw;
	const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(raw);
	if (!short) return null;
	return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`;
}
