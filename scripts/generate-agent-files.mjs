import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const BUILD_DIR = path.join(ROOT_DIR, 'build');
const STATIC_DIR = path.join(ROOT_DIR, 'static');
const SITE_URL = 'https://monishsharma080.github.io';

const INDEXABLE_ROUTES = [
	'/',
	'/guides',
	'/tools/interval-alarm-calculator',
	'/tools/wake-up-sleep-cycle-calculator',
	'/alternatives/free-alarm-clock-apps-android',
	'/alternatives/alarmy',
	'/alternatives/i-cant-wake-up-and-challenges-alarm',
	'/alternatives/repeat-alarm',
	'/alternatives/sleep-as-android',
	'/alternatives/google-clock-and-samsung-clock',
	'/alternatives/alarm-clock-xtreme-and-amdroid',
	'/guides/set-multiple-alarms-android',
	'/guides/loud-alarm-app-android-silent-mode',
	'/guides/medication-reminder-alarm-android',
	'/guides/alternate-day-and-recurring-alarm-android',
	'/guides/wake-up-mission-alarm-android',
	'/guides/alarm-for-heavy-sleepers-android',
	'/guides/android-alarm-not-ringing-fix',
	'/guides/hourly-reminder-alarm-android',
	'/guides/pomodoro-and-study-interval-alarm-android',
	'/es-mx',
	'/es-mx/alarmy',
	'/es',
	'/es/alarmy',
	'/de',
	'/de/alarmy',
	'/fr',
	'/fr/alarmy',
	'/it',
	'/it/alarmy',
	'/pt',
	'/pt/alarmy',
	'/nl',
	'/nl/alarmy',
	'/pl',
	'/pl/alarmy'
];

const AGENT_SKILLS = [
	{
		name: 'calculate-interval-alarms',
		type: 'skill-md',
		description:
			'Calculate start-to-end repeating interval alarm schedules on Android and generate pre-filled Clock-It Interval Calculator links.',
		url: '/.well-known/agent-skills/calculate-interval-alarms/SKILL.md'
	},
	{
		name: 'calculate-sleep-cycles',
		type: 'skill-md',
		description:
			'Calculate 90-minute sleep cycle bedtimes or wake-up times and pair them with a 30-minute repeating backup alarm window for Android.',
		url: '/.well-known/agent-skills/calculate-sleep-cycles/SKILL.md'
	},
	{
		name: 'android-alarm-troubleshooting',
		type: 'skill-md',
		description:
			'Diagnose silent or delayed Android alarms by phone brand (Samsung, Xiaomi, OnePlus, Oppo, Pixel) and compare Android alarm apps.',
		url: '/.well-known/agent-skills/android-alarm-troubleshooting/SKILL.md'
	}
];

function decodeHtmlEntities(input) {
	return input
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&apos;/g, "'")
		.replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
		.replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}

function stripTags(html) {
	return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
		.replace(/\s+/g, ' ')
		.trim();
}

function extractMeta(html) {
	const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
	const descMatch = html.match(
		/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
	);
	return {
		title: titleMatch ? decodeHtmlEntities(titleMatch[1]).trim() : 'Repeat Alarm Clock: Clock-It',
		description: descMatch ? decodeHtmlEntities(descMatch[1]).trim() : ''
	};
}

function extractJsonLd(html) {
	const blocks = [];
	const regex = /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
	let match;
	while ((match = regex.exec(html)) !== null) {
		const raw = match[1].trim();
		if (!raw) continue;
		try {
			blocks.push(JSON.parse(raw));
		} catch {
			// Skip malformed JSON-LD if any
		}
	}
	return blocks;
}

function convertTableToMarkdown(tableHtml) {
	const rows = [];
	const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
	let trMatch;
	while ((trMatch = trRegex.exec(tableHtml)) !== null) {
		const cells = [];
		const cellRegex = /<(th|td)[^>]*>([\s\S]*?)<\/\1>/gi;
		let cellMatch;
		while ((cellMatch = cellRegex.exec(trMatch[1])) !== null) {
			cells.push(stripTags(cellMatch[2]).replace(/\|/g, '\\|'));
		}
		if (cells.length > 0) rows.push(cells);
	}
	if (rows.length === 0) return '';
	const colCount = Math.max(...rows.map((r) => r.length));
	const padRow = (r) => [...r, ...Array(Math.max(0, colCount - r.length)).fill('')];
	const header = padRow(rows[0]);
	const separator = Array(colCount).fill('---');
	const body = rows.slice(1).map(padRow);
	return [
		`| ${header.join(' | ')} |`,
		`| ${separator.join(' | ')} |`,
		...body.map((r) => `| ${r.join(' | ')} |`)
	].join('\n');
}

function htmlToMarkdown(html) {
	const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
	let body = mainMatch ? mainMatch[1] : html;

	// Strip non-content elements
	body = body
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '')
		.replace(/<svg[\s\S]*?<\/svg>/gi, '')
		.replace(/<nav[\s\S]*?<\/nav>/gi, '')
		.replace(/<form[\s\S]*?<\/form>/gi, '');

	// Convert tables first using placeholder tokens
	const tables = [];
	body = body.replace(/<table[^>]*>[\s\S]*?<\/table>/gi, (tableHtml) => {
		const idx = tables.length;
		tables.push(convertTableToMarkdown(tableHtml));
		return `\n\n__TABLE_${idx}__\n\n`;
	});

	// Convert links
	body = body.replace(
		/<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
		(_, href, inner) => {
			const text = stripTags(inner);
			if (!text) return '';
			const resolved = href.startsWith('/') ? `${SITE_URL}${href}` : href;
			if (resolved.startsWith('#')) return text;
			return `[${text}](${resolved})`;
		}
	);

	// Convert headings
	body = body.replace(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, inner) => {
		const text = stripTags(inner);
		return text ? `\n\n${'#'.repeat(Number(level))} ${text}\n\n` : '';
	});

	// Convert FAQ summary/details & list items
	body = body.replace(/<summary[^>]*>([\s\S]*?)<\/summary>/gi, (_, inner) => {
		const text = stripTags(inner);
		return text ? `\n\n### ${text}\n\n` : '';
	});
	body = body.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => {
		const text = stripTags(inner);
		return text ? `\n- ${text}` : '';
	});
	body = body.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => {
		const text = stripTags(inner);
		return text ? `\n\n${text}\n\n` : '';
	});
	body = body.replace(/<br\s*\/?>/gi, '\n');

	// Strip remaining tags
	body = decodeHtmlEntities(body.replace(/<[^>]+>/g, ' '));

	// Restore tables
	body = body.replace(/__TABLE_(\d+)__/g, (_, idx) => tables[Number(idx)] || '');

	// Normalize whitespace cleanly
	return body
		.split('\n')
		.map((line) => line.replace(/[ \t]+/g, ' ').trim())
		.join('\n')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

function routeToHtmlPath(route) {
	if (route === '/') return path.join(BUILD_DIR, 'index.html');
	return path.join(BUILD_DIR, `${route.replace(/^\//, '')}.html`);
}

function routeToMdPath(route) {
	if (route === '/') return path.join(BUILD_DIR, 'index.md');
	return path.join(BUILD_DIR, `${route.replace(/^\//, '')}.md`);
}

function routeToMdUrl(route) {
	if (route === '/') return `${SITE_URL}/index.md`;
	return `${SITE_URL}${route}.md`;
}

function routeToCanonicalUrl(route) {
	return route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

function generateMarkdownAndFullCorpus() {
	const corpusSections = [
		'# Clock-It (Repeat Alarm Clock: Clock-It): Full documentation corpus',
		'',
		`> Canonical site: ${SITE_URL}/`,
		`> Concise index: ${SITE_URL}/llms.txt`,
		`> Agent Skills index: ${SITE_URL}/.well-known/agent-skills/index.json`,
		`> ARD AI Catalog: ${SITE_URL}/.well-known/ai-catalog.json`,
		''
	];

	let generatedCount = 0;

	for (const route of INDEXABLE_ROUTES) {
		const htmlPath = routeToHtmlPath(route);
		if (!existsSync(htmlPath)) {
			throw new Error(`Missing prerendered HTML for route ${route}: ${htmlPath}`);
		}

		const html = readFileSync(htmlPath, 'utf8');
		const meta = extractMeta(html);
		const markdownBody = htmlToMarkdown(html);
		const jsonLdBlocks = extractJsonLd(html);
		const canonicalUrl = routeToCanonicalUrl(route);
		const mdUrl = routeToMdUrl(route);

		const parts = [
			`---`,
			`title: ${JSON.stringify(meta.title)}`,
			`description: ${JSON.stringify(meta.description)}`,
			`canonical: ${canonicalUrl}`,
			`markdown: ${mdUrl}`,
			`---`,
			'',
			markdownBody
		];

		if (jsonLdBlocks.length > 0) {
			parts.push(
				'',
				'## Structured Data (JSON-LD)',
				'',
				'```json',
				JSON.stringify(jsonLdBlocks.length === 1 ? jsonLdBlocks[0] : jsonLdBlocks, null, 2),
				'```'
			);
		}

		const mdContent = `${parts.join('\n').trim()}\n`;
		const mdOutPath = routeToMdPath(route);
		mkdirSync(path.dirname(mdOutPath), { recursive: true });
		writeFileSync(mdOutPath, mdContent, 'utf8');
		generatedCount++;

		corpusSections.push(
			'---',
			'',
			`## ${meta.title}`,
			'',
			`- URL: ${canonicalUrl}`,
			`- Markdown: ${mdUrl}`,
			...(meta.description ? [`- Summary: ${meta.description}`] : []),
			'',
			markdownBody,
			''
		);
	}

	writeFileSync(path.join(BUILD_DIR, 'llms-full.txt'), `${corpusSections.join('\n').trim()}\n`, 'utf8');
	console.log(`[agent-files] Generated ${generatedCount} Markdown page mirrors + build/llms-full.txt`);
}

function generateAgentSkillsIndex() {
	const skillsWithDigests = AGENT_SKILLS.map((skill) => {
		const relPath = skill.url.replace(/^\//, '');
		const staticFile = path.join(STATIC_DIR, relPath);
		if (!existsSync(staticFile)) {
			throw new Error(`Missing agent skill file: ${staticFile}`);
		}
		const bytes = readFileSync(staticFile);
		const sha256 = createHash('sha256').update(bytes).digest('hex');
		return {
			...skill,
			digest: `sha256:${sha256}`
		};
	});

	const indexDoc = {
		$schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
		skills: skillsWithDigests
	};

	const serialized = `${JSON.stringify(indexDoc, null, 2)}\n`;

	for (const baseDir of [STATIC_DIR, BUILD_DIR]) {
		const outPath = path.join(baseDir, '.well-known', 'agent-skills', 'index.json');
		mkdirSync(path.dirname(outPath), { recursive: true });
		writeFileSync(outPath, serialized, 'utf8');
	}

	console.log(`[agent-files] Synced /.well-known/agent-skills/index.json (${skillsWithDigests.length} skills with sha256 digests)`);
}

generateMarkdownAndFullCorpus();
generateAgentSkillsIndex();
