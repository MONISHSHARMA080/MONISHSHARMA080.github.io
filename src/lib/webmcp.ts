import { PLAY_STORE_BASE_URL, SEO_PAGES, SITE_URL } from '$lib/seo';

interface ToolSchema {
	type: 'object';
	properties: Record<string, unknown>;
	required?: string[];
}

interface WebMcpToolDefinition {
	name: string;
	title: string;
	description: string;
	inputSchema: ToolSchema;
	outputSchema: ToolSchema;
	annotations?: { readOnlyHint?: boolean; idempotentHint?: boolean };
	execute: (args: Record<string, unknown>) => Promise<Record<string, unknown>>;
}

interface SpecToolManager {
	registerTool: (
		tool: {
			name: string;
			naturalLanguageProperties: {
				title?: string;
				description: string;
				inputSchema: ToolSchema;
				outputSchema?: ToolSchema;
				annotations?: { readOnlyHint?: boolean; idempotentHint?: boolean };
			};
			execute: (args: Record<string, unknown>) => Promise<Record<string, unknown>>;
		},
		options?: { signal?: AbortSignal }
	) => Promise<void> | void;
}

interface LegacyModelContext {
	registerTool: (
		tool: {
			name: string;
			title?: string;
			description: string;
			inputSchema: ToolSchema;
			annotations?: { readOnlyHint?: boolean; idempotentHint?: boolean };
			execute: (args: Record<string, unknown>) => Promise<Record<string, unknown>>;
		},
		options?: { signal?: AbortSignal }
	) => Promise<void> | void;
}

declare global {
	interface Window {
		toolManager?: SpecToolManager;
	}
	interface Document {
		modelContext?: LegacyModelContext;
	}
}

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

function parseMinutes(hhmm: string): number {
	const [hStr, mStr] = hhmm.split(':');
	return Number(hStr) * 60 + Number(mStr);
}

function normalizeMinutes(totalMinutes: number): number {
	return ((totalMinutes % 1440) + 1440) % 1440;
}

function formatHHMM(totalMinutes: number): string {
	const normalized = normalizeMinutes(totalMinutes);
	const hours = Math.floor(normalized / 60)
		.toString()
		.padStart(2, '0');
	const minutes = (normalized % 60).toString().padStart(2, '0');
	return `${hours}:${minutes}`;
}

function formatTime12h(totalMinutes: number): { label: string; nextDay: boolean } {
	const nextDay = totalMinutes >= 1440;
	const normalized = normalizeMinutes(totalMinutes);
	const hours24 = Math.floor(normalized / 60);
	const minutes = normalized % 60;
	const period = hours24 >= 12 ? 'PM' : 'AM';
	const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
	return {
		label: `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`,
		nextDay
	};
}

const TOOLS: readonly WebMcpToolDefinition[] = [
	{
		name: 'calculate_interval_alarms',
		title: 'Calculate Interval Alarm Schedule',
		description:
			'Calculate every ring time, total alarm count, and a shareable Clock-It Interval Alarm Calculator URL for a start time, end time, and repeat interval (1-240 minutes).',
		inputSchema: {
			type: 'object',
			properties: {
				startTime: {
					type: 'string',
					description: 'Start time in 24-hour HH:MM format (for example, "06:00").'
				},
				endTime: {
					type: 'string',
					description: 'End time in 24-hour HH:MM format (for example, "07:00").'
				},
				intervalMinutes: {
					type: 'integer',
					minimum: 1,
					maximum: 240,
					description: 'Repeat interval in minutes between alarms (1 to 240).'
				}
			},
			required: ['startTime', 'endTime', 'intervalMinutes']
		},
		outputSchema: {
			type: 'object',
			properties: {
				count: { type: 'integer' },
				wrapsOvernight: { type: 'boolean' },
				ringTimes: { type: 'array', items: { type: 'string' } },
				calculatorUrl: { type: 'string' },
				playStoreUrl: { type: 'string' }
			}
		},
		annotations: { readOnlyHint: true, idempotentHint: true },
		execute: async (args) => {
			const startTime = typeof args.startTime === 'string' ? args.startTime.trim() : '06:00';
			const endTime = typeof args.endTime === 'string' ? args.endTime.trim() : '07:00';
			const rawInterval = Number(args.intervalMinutes ?? 5);
			const intervalMinutes = Number.isFinite(rawInterval)
				? Math.min(240, Math.max(1, Math.round(rawInterval)))
				: 5;

			if (!TIME_PATTERN.test(startTime) || !TIME_PATTERN.test(endTime)) {
				return {
					error: 'startTime and endTime must use 24-hour HH:MM format (e.g., "06:00", "07:00").'
				};
			}

			const startMin = parseMinutes(startTime);
			let endMin = parseMinutes(endTime);
			const wrapsOvernight = endMin < startMin;
			if (wrapsOvernight) endMin += 1440;

			const ringTimes: string[] = [];
			for (let t = startMin; t <= endMin && ringTimes.length < 720; t += intervalMinutes) {
				const formatted = formatTime12h(t);
				ringTimes.push(formatted.nextDay ? `${formatted.label} (+1d)` : formatted.label);
			}

			const calculatorUrl = `${SITE_URL}/tools/interval-alarm-calculator?start=${encodeURIComponent(startTime)}&end=${encodeURIComponent(endTime)}&interval=${intervalMinutes}`;

			return {
				startTime,
				endTime,
				intervalMinutes,
				wrapsOvernight,
				count: ringTimes.length,
				ringTimes,
				calculatorUrl,
				playStoreUrl: PLAY_STORE_BASE_URL
			};
		}
	},
	{
		name: 'calculate_sleep_cycles',
		title: 'Calculate Sleep Cycles & Backup Alarm Window',
		description:
			'Calculate 90-minute sleep cycle bedtimes or wake-up times plus a matching 30-minute repeating backup alarm window for Android.',
		inputSchema: {
			type: 'object',
			properties: {
				mode: {
					type: 'string',
					enum: ['wake', 'bed'],
					description: '"wake" to calculate bedtimes for a target wake time, or "bed" to calculate wake times for a bedtime.'
				},
				time: {
					type: 'string',
					description: 'Target wake time or bedtime in 24-hour HH:MM format (for example, "07:00").'
				},
				latencyMinutes: {
					type: 'integer',
					minimum: 0,
					maximum: 60,
					description: 'Minutes it takes to fall asleep (default 15).'
				},
				backupIntervalMinutes: {
					type: 'integer',
					enum: [2, 5, 10],
					description: 'Backup alarm repeat interval in minutes across the 30-minute safety window (default 5).'
				}
			},
			required: ['mode', 'time']
		},
		outputSchema: {
			type: 'object',
			properties: {
				mode: { type: 'string' },
				cycles: { type: 'array' },
				calculatorUrl: { type: 'string' }
			}
		},
		annotations: { readOnlyHint: true, idempotentHint: true },
		execute: async (args) => {
			const mode = args.mode === 'bed' ? 'bed' : 'wake';
			const time = typeof args.time === 'string' ? args.time.trim() : '07:00';
			const rawLatency = Number(args.latencyMinutes ?? 15);
			const latencyMinutes = Number.isFinite(rawLatency)
				? Math.min(60, Math.max(0, Math.round(rawLatency)))
				: 15;
			const rawBackup = Number(args.backupIntervalMinutes ?? 5);
			const backupIntervalMinutes = [2, 5, 10].includes(rawBackup) ? rawBackup : 5;

			if (!TIME_PATTERN.test(time)) {
				return { error: 'time must use 24-hour HH:MM format (e.g., "07:00").' };
			}

			const baseMin = parseMinutes(time);
			const cycleCounts = mode === 'wake' ? [6, 5, 4, 3] : [3, 4, 5, 6];

			const cycles = cycleCounts.map((count) => {
				const totalSleepMin = count * 90;
				const bedtimeMin =
					mode === 'wake' ? normalizeMinutes(baseMin - (totalSleepMin + latencyMinutes)) : baseMin;
				const wakeMin =
					mode === 'wake' ? baseMin : normalizeMinutes(baseMin + latencyMinutes + totalSleepMin);
				const backupEndMin = normalizeMinutes(wakeMin + 30);

				return {
					cycles: count,
					sleepHours: totalSleepMin / 60,
					recommended: count === 5,
					bedtime: formatTime12h(bedtimeMin).label,
					wakeTime: formatTime12h(wakeMin).label,
					backupWindow: {
						start: formatHHMM(wakeMin),
						end: formatHHMM(backupEndMin),
						intervalMinutes: backupIntervalMinutes,
						alarmCount: Math.floor(30 / backupIntervalMinutes) + 1
					}
				};
			});

			return {
				mode,
				time,
				latencyMinutes,
				cycles,
				calculatorUrl: `${SITE_URL}/tools/wake-up-sleep-cycle-calculator`,
				playStoreUrl: PLAY_STORE_BASE_URL
			};
		}
	},
	{
		name: 'search_clockit_guides',
		title: 'Search Clock-It Guides, Comparisons & Tools',
		description:
			'Search all Android alarm guides, app comparisons, and free tools on monishsharma080.github.io and return both HTML and token-efficient Markdown URLs.',
		inputSchema: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description: 'Keywords to match against guide titles, descriptions, and URLs.'
				},
				category: {
					type: 'string',
					enum: ['Guide', 'Comparison', 'Tool'],
					description: 'Optional category filter.'
				}
			},
			required: ['query']
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: { type: 'array' },
				llmsTxtUrl: { type: 'string' },
				llmsFullTxtUrl: { type: 'string' }
			}
		},
		annotations: { readOnlyHint: true, idempotentHint: true },
		execute: async (args) => {
			const query = typeof args.query === 'string' ? args.query.trim().toLowerCase() : '';
			const category = typeof args.category === 'string' ? args.category : undefined;
			const tokens = query.split(/\s+/).filter(Boolean);

			const matches = SEO_PAGES.filter((page) => {
				if (category && page.category !== category) return false;
				if (tokens.length === 0) return true;
				const haystack = `${page.title} ${page.shortTitle} ${page.description} ${page.href}`.toLowerCase();
				return tokens.some((token) => haystack.includes(token));
			}).map((page) => ({
				title: page.title,
				category: page.category,
				description: page.description,
				url: `${SITE_URL}${page.href}`,
				markdownUrl: `${SITE_URL}${page.href}.md`
			}));

			return {
				query,
				count: matches.length,
				results: matches,
				llmsTxtUrl: `${SITE_URL}/llms.txt`,
				llmsFullTxtUrl: `${SITE_URL}/llms-full.txt`
			};
		}
	}
];

/**
 * Registers Clock-It's interactive tools with the browser WebMCP API when available.
 * Returns a cleanup function that aborts registrations on unmount.
 */
export function registerWebMcpTools(): () => void {
	if (typeof window === 'undefined' || typeof document === 'undefined') {
		return () => {};
	}

	const controller = new AbortController();
	const { signal } = controller;

	try {
		if (window.toolManager?.registerTool) {
			for (const tool of TOOLS) {
				void window.toolManager.registerTool(
					{
						name: tool.name,
						naturalLanguageProperties: {
							title: tool.title,
							description: tool.description,
							inputSchema: tool.inputSchema,
							outputSchema: tool.outputSchema,
							annotations: tool.annotations
						},
						execute: tool.execute
					},
					{ signal }
				);
			}
		} else if (document.modelContext?.registerTool) {
			for (const tool of TOOLS) {
				void document.modelContext.registerTool(
					{
						name: tool.name,
						title: tool.title,
						description: tool.description,
						inputSchema: tool.inputSchema,
						annotations: tool.annotations,
						execute: tool.execute
					},
					{ signal }
				);
			}
		}
	} catch {
		// Ignore unsupported experimental browser implementations cleanly.
	}

	return () => {
		controller.abort();
	};
}
