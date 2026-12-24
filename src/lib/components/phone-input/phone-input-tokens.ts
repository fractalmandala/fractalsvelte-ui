export interface PhoneCountry {
	iso: string;
	name: string;
	dial: string;
	patterns: string[];
	trunk: string;
	example: string;
	areaCodes?: string[];
}

export type PhoneStatus = 'empty' | 'incomplete' | 'valid' | 'too-long';

export interface PhoneInputDetails {
	iso: string;
	name: string;
	formatted: string;
	status: PhoneStatus;
	valid: boolean;
}

interface PhoneCountrySeed {
	iso: string;
	name: string;
	dial: string;
	patterns: string | string[];
	example: string;
	trunk?: string;
	areaCodes?: string[];
}

const NO_TRUNK = '';
const DEFAULT_TRUNK = '0';

const entries: PhoneCountrySeed[] = [
	{ iso: 'US', name: 'United States', dial: '1', patterns: '(###) ###-####', example: '2015550123', trunk: '1', areaCodes: '201 212 303 312 415 503 617 702 713 917'.split(' ') },
	{ iso: 'CA', name: 'Canada', dial: '1', patterns: '(###) ###-####', example: '5065550123', trunk: '1', areaCodes: '204 226 236 249 250 263 289 306 343 365 403 416 418 437 438 450 514 519 587 604 613 647 705 709 778 780 807 819 867 902 905'.split(' ') },
	{ iso: 'MX', name: 'Mexico', dial: '52', patterns: '## #### ####', example: '2221234567', trunk: NO_TRUNK },
	{ iso: 'BR', name: 'Brazil', dial: '55', patterns: ['(##) ####-####', '(##) #####-####'], example: '11961234567' },
	{ iso: 'AR', name: 'Argentina', dial: '54', patterns: '## ####-####', example: '1123456789' },
	{ iso: 'CO', name: 'Colombia', dial: '57', patterns: '### ### ####', example: '3211234567', trunk: NO_TRUNK },
	{ iso: 'GB', name: 'United Kingdom', dial: '44', patterns: '#### ######', example: '7400123456' },
	{ iso: 'IE', name: 'Ireland', dial: '353', patterns: '## ### ####', example: '850123456' },
	{ iso: 'FR', name: 'France', dial: '33', patterns: '# ## ## ## ##', example: '612345678' },
	{ iso: 'DE', name: 'Germany', dial: '49', patterns: '### #######', example: '1512345678' },
	{ iso: 'ES', name: 'Spain', dial: '34', patterns: '### ## ## ##', example: '612345678', trunk: NO_TRUNK },
	{ iso: 'IT', name: 'Italy', dial: '39', patterns: ['### ### ###', '### ### ####'], example: '3123456789', trunk: NO_TRUNK },
	{ iso: 'PT', name: 'Portugal', dial: '351', patterns: '### ### ###', example: '912345678', trunk: NO_TRUNK },
	{ iso: 'NL', name: 'Netherlands', dial: '31', patterns: '# ########', example: '612345678' },
	{ iso: 'BE', name: 'Belgium', dial: '32', patterns: '### ## ## ##', example: '470123456' },
	{ iso: 'CH', name: 'Switzerland', dial: '41', patterns: '## ### ## ##', example: '781234567' },
	{ iso: 'SE', name: 'Sweden', dial: '46', patterns: '## ### ## ##', example: '701234567' },
	{ iso: 'NO', name: 'Norway', dial: '47', patterns: '### ## ###', example: '40612345', trunk: NO_TRUNK },
	{ iso: 'DK', name: 'Denmark', dial: '45', patterns: '## ## ## ##', example: '32123456', trunk: NO_TRUNK },
	{ iso: 'FI', name: 'Finland', dial: '358', patterns: '## ### ####', example: '41234567' },
	{ iso: 'PL', name: 'Poland', dial: '48', patterns: '### ### ###', example: '512345678', trunk: NO_TRUNK },
	{ iso: 'GR', name: 'Greece', dial: '30', patterns: '### ### ####', example: '6912345678', trunk: NO_TRUNK },
	{ iso: 'UA', name: 'Ukraine', dial: '380', patterns: '## ### ## ##', example: '501234567' },
	{ iso: 'TR', name: 'Türkiye', dial: '90', patterns: '### ### ## ##', example: '5012345678' },
	{ iso: 'IL', name: 'Israel', dial: '972', patterns: '##-###-####', example: '502345678' },
	{ iso: 'AE', name: 'United Arab Emirates', dial: '971', patterns: '## ### ####', example: '501234567' },
	{ iso: 'SA', name: 'Saudi Arabia', dial: '966', patterns: '## ### ####', example: '512345678' },
	{ iso: 'EG', name: 'Egypt', dial: '20', patterns: '### ### ####', example: '1001234567' },
	{ iso: 'NG', name: 'Nigeria', dial: '234', patterns: '### ### ####', example: '8021234567' },
	{ iso: 'KE', name: 'Kenya', dial: '254', patterns: '### ######', example: '712123456' },
	{ iso: 'ZA', name: 'South Africa', dial: '27', patterns: '## ### ####', example: '711234567' },
	{ iso: 'IN', name: 'India', dial: '91', patterns: '##### #####', example: '8123456789' },
	{ iso: 'PK', name: 'Pakistan', dial: '92', patterns: '### #######', example: '3012345678' },
	{ iso: 'CN', name: 'China', dial: '86', patterns: '### #### ####', example: '13123456789' },
	{ iso: 'JP', name: 'Japan', dial: '81', patterns: '##-####-####', example: '9012345678' },
	{ iso: 'KR', name: 'South Korea', dial: '82', patterns: '##-###-####', example: '1020000000' },
	{ iso: 'TW', name: 'Taiwan', dial: '886', patterns: '### ### ###', example: '912345678' },
	{ iso: 'HK', name: 'Hong Kong', dial: '852', patterns: '#### ####', example: '51234567', trunk: NO_TRUNK },
	{ iso: 'SG', name: 'Singapore', dial: '65', patterns: '#### ####', example: '81234567', trunk: NO_TRUNK },
	{ iso: 'MY', name: 'Malaysia', dial: '60', patterns: '## - ### ####', example: '123456789' },
	{ iso: 'PH', name: 'Philippines', dial: '63', patterns: '### ### ####', example: '9051234567' },
	{ iso: 'ID', name: 'Indonesia', dial: '62', patterns: '###-####-####', example: '8123456789' },
	{ iso: 'TH', name: 'Thailand', dial: '66', patterns: '## ### ####', example: '812345678' },
	{ iso: 'VN', name: 'Vietnam', dial: '84', patterns: '## ### ## ##', example: '912345678' },
	{ iso: 'AU', name: 'Australia', dial: '61', patterns: '### ### ###', example: '412345678' },
	{ iso: 'NZ', name: 'New Zealand', dial: '64', patterns: '## ### ####', example: '211234567' }
];

export const PHONE_COUNTRIES: PhoneCountry[] = entries.map((seed) => ({
	iso: seed.iso,
	name: seed.name,
	dial: seed.dial,
	patterns: Array.isArray(seed.patterns) ? seed.patterns : [seed.patterns],
	trunk: seed.trunk ?? DEFAULT_TRUNK,
	example: seed.example,
	areaCodes: seed.areaCodes
}));

const byIso = new Map(PHONE_COUNTRIES.map((entry) => [entry.iso, entry]));

export function digitize(text: string): string {
	return text.replace(/\D/g, '');
}

function capacity(pattern: string): number {
	return pattern.split('#').length - 1;
}

export function lengthsOf(entry: PhoneCountry): number[] {
	return entry.patterns.map(capacity);
}

export function splitTrunk(entry: PhoneCountry, digits: string): [string, string] {
	return entry.trunk && digits.startsWith(entry.trunk)
		? [entry.trunk, digits.slice(entry.trunk.length)]
		: [NO_TRUNK, digits];
}

function fillPattern(digits: string, pattern: string): string {
	let out = '';
	let at = 0;
	for (const char of pattern) {
		if (at >= digits.length) break;
		if (char === '#') {
			out += digits[at];
			at += 1;
		} else {
			out += char;
		}
	}
	return out + digits.slice(at);
}

export function formatNational(entry: PhoneCountry, digits: string): string {
	const [trunk, rest] = splitTrunk(entry, digits);
	const pattern = entry.patterns.find((candidate) => capacity(candidate) >= rest.length) ?? entry.patterns[entry.patterns.length - 1];
	const body = fillPattern(rest, pattern);
	if (!trunk) return body;
	if (!rest) return trunk;
	return `${trunk} ${body}`;
}

export function clip(entry: PhoneCountry, digits: string): string {
	return digits.slice(0, splitTrunk(entry, digits)[0].length + Math.max(...lengthsOf(entry)));
}

export function statusOf(entry: PhoneCountry, digits: string): PhoneStatus {
	const national = splitTrunk(entry, digits)[1];
	if (!national) return 'empty';
	const lengths = lengthsOf(entry);
	if (lengths.includes(national.length)) return 'valid';
	return national.length > Math.max(...lengths) ? 'too-long' : 'incomplete';
}

export function toE164(entry: PhoneCountry, digits: string): string {
	const national = splitTrunk(entry, digits)[1];
	return national ? `+${entry.dial}${national}` : '';
}

export function lookup(iso: string): PhoneCountry | undefined {
	return byIso.get(iso);
}

export function scopeOf(codes?: string[]): PhoneCountry[] {
	if (!codes || codes.length === 0) return PHONE_COUNTRIES;
	const wanted = new Set(codes.map((code) => code.toUpperCase()));
	const picked = PHONE_COUNTRIES.filter((entry) => wanted.has(entry.iso));
	return picked.length ? picked : PHONE_COUNTRIES;
}

export function resolveInternational(
	raw: string,
	pool: PhoneCountry[]
): { country: PhoneCountry; national: string } | null {
	const text = raw.trim();
	let body = '';
	if (text.startsWith('+')) body = digitize(text.slice(1));
	else if (text.startsWith('00')) body = digitize(text.slice(2));
	else return null;
	const dialLengths = [...new Set(pool.map((entry) => entry.dial.length))].sort(
		(a, b) => b - a
	);
	for (const length of dialLengths) {
		const dial = body.slice(0, length);
		const candidates = pool.filter((entry) => entry.dial === dial);
		if (!candidates.length) continue;
		const nationalPart = body.slice(length);
		const picked =
			candidates.find((entry) =>
				entry.areaCodes?.some((code) => nationalPart.startsWith(code))
			) ??
			candidates.find((entry) => !entry.areaCodes) ??
			candidates[0];
		let national = nationalPart;
		if (
			picked.trunk &&
			national.startsWith(picked.trunk) &&
			national.length - picked.trunk.length >= Math.min(...lengthsOf(picked))
		) {
			national = national.slice(picked.trunk.length);
		}
		return { country: picked, national: clip(picked, national) };
	}
	return null;
}

export function matchesQuery(entry: PhoneCountry, needle: string): boolean {
	const query = needle.trim().toLowerCase();
	if (!query) return true;
	if (query === '+' || query === '00') return true;
	const digits = digitize(query);
	if (digits && /^[+\d][\d\s()-]*$/.test(query)) {
		return entry.dial.startsWith(digits) || digits.startsWith(entry.dial);
	}
	return entry.name.toLowerCase().includes(query) || entry.iso.toLowerCase() === query;
}

export function detailsOf(entry: PhoneCountry, digits: string): PhoneInputDetails {
	const status = statusOf(entry, digits);
	return {
		iso: entry.iso,
		name: entry.name,
		formatted: formatNational(entry, digits),
		status,
		valid: status === 'valid'
	};
}

export function lengthCopy(entry: PhoneCountry): string {
	const lengths = [...new Set(lengthsOf(entry))].sort((a, b) => a - b);
	if (lengths.length === 1) return `${lengths[0]}`;
	return `${lengths.slice(0, -1).join(', ')} or ${lengths[lengths.length - 1]}`;
}

export function flagEmoji(iso: string): string {
	return String.fromCodePoint(
		...iso
			.toUpperCase()
			.split('')
			.map((letter) => 127397 + letter.charCodeAt(0))
	);
}

export function caretAfterDigits(text: string, count: number): number {
	if (count <= 0) {
		const first = text.search(/\d/);
		return first < 0 ? text.length : first;
	}
	let seen = 0;
	for (let index = 0; index < text.length; index += 1) {
		if (/\d/.test(text[index])) {
			seen += 1;
			if (seen === count) return index + 1;
		}
	}
	return text.length;
}
