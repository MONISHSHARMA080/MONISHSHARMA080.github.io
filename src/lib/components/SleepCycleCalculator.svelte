<script lang="ts">
	import PlayStoreButton from './PlayStoreButton.svelte';
	import { trackEvent } from '$lib/analytics';

	interface Props {
		utmCampaign?: string;
	}

	let { utmCampaign = 'seo_sleep_cycle_calculator' }: Props = $props();

	type CalculatorMode = 'wake' | 'bed';

	interface CycleOption {
		cycles: number;
		hoursLabel: string;
		bedtimeMin: number;
		wakeMin: number;
		recommended: boolean;
		note: string;
	}

	const CYCLE_MINUTES = 90;
	const SAFETY_WINDOW_MINUTES = 30;
	const latencyOptions = [5, 10, 15, 20, 30] as const;
	const backupIntervals = [2, 5, 10] as const;

	const cycleMeta: Record<number, { hoursLabel: string; note: string; recommended: boolean }> = {
		6: { hoursLabel: '9h', note: 'Full recovery', recommended: false },
		5: { hoursLabel: '7.5h', note: 'Recommended', recommended: true },
		4: { hoursLabel: '6h', note: 'Short night', recommended: false },
		3: { hoursLabel: '4.5h', note: 'Minimum reset', recommended: false }
	};

	let mode = $state<CalculatorMode>('wake');
	let wakeTime = $state('07:00');
	let bedTime = $state('23:00');
	let latencyMinutes = $state<number>(15);
	let selectedCycles = $state<number>(5);
	let backupInterval = $state<2 | 5 | 10>(5);
	let copied = $state(false);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	function parseMinutes(hhmm: string): number {
		const [hStr, mStr] = hhmm.split(':');
		const h = Number(hStr);
		const m = Number(mStr);
		if (Number.isNaN(h) || Number.isNaN(m)) return 0;
		return h * 60 + m;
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
		const paddedMinutes = minutes.toString().padStart(2, '0');
		return {
			label: `${hours12}:${paddedMinutes} ${period}`,
			nextDay
		};
	}

	function setMode(nextMode: CalculatorMode) {
		if (mode === nextMode) return;
		mode = nextMode;
		trackEvent('sleep_cycle_mode', { mode: nextMode });
	}

	function useRightNow() {
		const now = new Date();
		bedTime = formatHHMM(now.getHours() * 60 + now.getMinutes());
		trackEvent('sleep_cycle_mode', { mode: 'bed', action: 'use_right_now' });
	}

	const cycleOptions = $derived.by<CycleOption[]>(() => {
		if (mode === 'wake') {
			const targetWakeMin = parseMinutes(wakeTime);
			return [6, 5, 4, 3].map((cycles) => {
				const meta = cycleMeta[cycles];
				const bedtimeMin = normalizeMinutes(targetWakeMin - (cycles * CYCLE_MINUTES + latencyMinutes));
				return {
					cycles,
					hoursLabel: meta.hoursLabel,
					bedtimeMin,
					wakeMin: targetWakeMin,
					recommended: meta.recommended,
					note: meta.note
				};
			});
		}

		const targetBedMin = parseMinutes(bedTime);
		return [3, 4, 5, 6].map((cycles) => {
			const meta = cycleMeta[cycles];
			const wakeMin = normalizeMinutes(targetBedMin + latencyMinutes + cycles * CYCLE_MINUTES);
			return {
				cycles,
				hoursLabel: meta.hoursLabel,
				bedtimeMin: targetBedMin,
				wakeMin,
				recommended: meta.recommended,
				note: meta.note
			};
		});
	});

	const selectedOption = $derived.by(() => {
		return cycleOptions.find((option) => option.cycles === selectedCycles) ?? cycleOptions[0];
	});

	const safetyWindow = $derived.by(() => {
		const startMin = normalizeMinutes(selectedOption.wakeMin);
		const endMin = startMin + SAFETY_WINDOW_MINUTES;
		const times: { label: string; nextDay: boolean }[] = [];

		for (let t = startMin; t <= endMin; t += backupInterval) {
			times.push(formatTime12h(t));
		}

		return {
			startLabel: formatTime12h(startMin).label,
			endLabel: formatTime12h(endMin).label,
			wrapsOvernight: endMin >= 1440,
			startHHMM: formatHHMM(startMin),
			endHHMM: formatHHMM(endMin),
			times
		};
	});

	const customizeHref = $derived(
		`/tools/interval-alarm-calculator?start=${safetyWindow.startHHMM}&end=${safetyWindow.endHHMM}&interval=${backupInterval}`
	);

	async function copyPlan() {
		const bedtimeLabel = formatTime12h(selectedOption.bedtimeMin).label;
		const wakeLabel = formatTime12h(selectedOption.wakeMin).label;
		const ringTimes = safetyWindow.times
			.map((item) => (item.nextDay ? `${item.label} (+1d)` : item.label))
			.join(', ');

		const planText = [
			'Sleep Cycle & Wake-Up Alarm Plan (Clock-It)',
			`• Bedtime: ${bedtimeLabel} (includes ${latencyMinutes} min to fall asleep)`,
			`• Optimal wake-up: ${wakeLabel} (${selectedOption.cycles} cycles · ${selectedOption.hoursLabel} sleep)`,
			`• Wake-up safety window: ${safetyWindow.startLabel} → ${safetyWindow.endLabel} (every ${backupInterval} min · ${safetyWindow.times.length} alarms)`,
			`• Ring times: ${ringTimes}`
		].join('\n');

		try {
			if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(planText);
			} else if (typeof document !== 'undefined') {
				const textarea = document.createElement('textarea');
				textarea.value = planText;
				textarea.setAttribute('readonly', '');
				textarea.style.position = 'absolute';
				textarea.style.left = '-9999px';
				document.body.appendChild(textarea);
				textarea.select();
				document.execCommand('copy');
				document.body.removeChild(textarea);
			}

			copied = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copied = false;
			}, 2200);

			trackEvent('sleep_cycle_copy', {
				mode,
				cycles: selectedOption.cycles,
				interval: backupInterval,
				alarms: safetyWindow.times.length
			});
		} catch {
			// Ignore clipboard failures in restricted browser contexts.
		}
	}
</script>

<section
	class="rounded-[28px] border border-black/[0.06] bg-surface/70 p-5 sm:p-9"
	aria-label="Sleep cycle and wake-up alarm calculator"
>
	<!-- Header + Mode Switcher -->
	<div class="flex flex-col gap-5">
		<div>
			<p class="text-xs font-semibold uppercase tracking-wider text-primary">
				90-minute cycle calculator
			</p>
			<h2 class="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
				Plan your sleep cycles &amp; backup alarm window
			</h2>
		</div>

		<div
			role="tablist"
			aria-label="Sleep cycle calculation mode"
			class="grid grid-cols-2 gap-1.5 rounded-2xl bg-white p-1.5 ring-1 ring-black/[0.06] sm:inline-grid sm:w-fit sm:rounded-full"
		>
			<button
				type="button"
				role="tab"
				aria-selected={mode === 'wake'}
				onclick={() => setMode('wake')}
				class="min-w-0 cursor-pointer rounded-xl px-3 py-2.5 text-center text-xs font-semibold transition sm:rounded-full sm:px-5 sm:text-sm {mode ===
				'wake'
					? 'bg-foreground text-white shadow-xs'
					: 'text-foreground/75 hover:text-foreground'}"
			>
				I need to wake up at…
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={mode === 'bed'}
				onclick={() => setMode('bed')}
				class="min-w-0 cursor-pointer rounded-xl px-3 py-2.5 text-center text-xs font-semibold transition sm:rounded-full sm:px-5 sm:text-sm {mode ===
				'bed'
					? 'bg-foreground text-white shadow-xs'
					: 'text-foreground/75 hover:text-foreground'}"
			>
				I'm going to bed at…
			</button>
		</div>
	</div>

	<!-- Primary Time Input + Fall-Asleep Latency -->
	<div class="mt-5 grid gap-3 sm:grid-cols-12 sm:gap-4">
		{#if mode === 'wake'}
			<label
				class="flex min-w-0 flex-col gap-1.5 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06] sm:col-span-5"
			>
				<span class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">
					Target wake-up time
				</span>
				<input
					type="time"
					bind:value={wakeTime}
					class="tabular-nums w-full min-w-0 max-w-full bg-transparent text-xl font-bold text-foreground outline-none sm:text-2xl"
				/>
			</label>
		{:else}
			<div
				class="flex min-w-0 flex-col gap-2 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06] sm:col-span-5"
			>
				<div class="flex items-center justify-between gap-2">
					<label
						for="sleep-cycle-bedtime"
						class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs"
					>
						Bedtime
					</label>
					<button
						type="button"
						onclick={useRightNow}
						class="cursor-pointer rounded-full bg-[#c2d2ff]/55 px-2.5 py-1 text-[11px] font-semibold text-[#1e2b5c] transition hover:bg-[#c2d2ff]/80"
					>
						Use right now
					</button>
				</div>
				<input
					id="sleep-cycle-bedtime"
					type="time"
					bind:value={bedTime}
					class="tabular-nums w-full min-w-0 max-w-full bg-transparent text-xl font-bold text-foreground outline-none sm:text-2xl"
				/>
			</div>
		{/if}

		<div
			class="flex min-w-0 flex-col justify-between gap-2.5 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06] sm:col-span-7"
		>
			<div class="flex items-center justify-between gap-2">
				<span class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">
					Time to fall asleep
				</span>
				<span class="text-xs font-semibold text-foreground/75 tabular-nums">
					{latencyMinutes} min
				</span>
			</div>
			<div class="flex flex-wrap gap-1.5" role="group" aria-label="Fall-asleep latency in minutes">
				{#each latencyOptions as mins}
					<button
						type="button"
						aria-pressed={latencyMinutes === mins}
						onclick={() => (latencyMinutes = mins)}
						class="cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold tabular-nums transition {latencyMinutes ===
						mins
							? 'bg-primary text-primary-foreground'
							: 'bg-surface/80 text-foreground/80 ring-1 ring-black/[0.06] hover:bg-surface hover:text-foreground'}"
					>
						{mins} min
					</button>
				{/each}
			</div>
		</div>
	</div>

	<!-- Recommended Cycle Cards -->
	<div class="mt-6">
		<div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
			<p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
				{mode === 'wake' ? 'Recommended bedtimes' : 'Optimal wake-up times'}
			</p>
			<p class="text-xs text-muted-foreground">
				Tap a cycle to update your backup alarm window
			</p>
		</div>

		<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
			{#each cycleOptions as option}
				{@const isSelected = selectedCycles === option.cycles}
				{@const primaryLabel =
					mode === 'wake'
						? formatTime12h(option.bedtimeMin).label
						: formatTime12h(option.wakeMin).label}
				<button
					type="button"
					aria-pressed={isSelected}
					onclick={() => (selectedCycles = option.cycles)}
					class="group flex min-w-0 cursor-pointer flex-col justify-between rounded-2xl p-4 text-left transition {isSelected
						? 'bg-white ring-2 ring-primary shadow-[0_12px_28px_-14px_rgba(37,83,232,0.45)]'
						: 'bg-white/90 ring-1 ring-black/[0.07] hover:bg-white hover:ring-black/15'}"
				>
					<div class="flex items-center justify-between gap-1.5">
						<span
							class="rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide {option.recommended
								? 'bg-[#c2d2ff]/70 text-[#1e2b5c]'
								: 'bg-surface text-muted-foreground'}"
						>
							{option.note}
						</span>
						{#if isSelected}
							<span class="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true"></span>
						{/if}
					</div>

					<p class="mt-3 text-xl font-bold tracking-tight text-foreground tabular-nums sm:text-2xl">
						{primaryLabel}
					</p>

					<p class="mt-1 text-xs font-medium text-muted-foreground tabular-nums">
						{option.cycles} cycles · {option.hoursLabel}
					</p>
				</button>
			{/each}
		</div>
	</div>

	<!-- Clock-It Wake-Up Safety Window Bridge -->
	<div class="mt-6 rounded-2xl bg-white p-5 ring-1 ring-black/[0.08] sm:p-6">
		<div class="flex flex-col justify-between gap-4 border-b border-border/70 pb-4 sm:flex-row sm:items-start">
			<div class="min-w-0">
				<div class="flex flex-wrap items-center gap-2">
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">
						Clock-It Wake-Up Safety Window
					</p>
					<span class="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground tabular-nums">
						Bed {formatTime12h(selectedOption.bedtimeMin).label} · {selectedOption.cycles} cycles ({selectedOption.hoursLabel})
					</span>
				</div>
				<p class="mt-1.5 text-lg font-bold tracking-tight text-foreground tabular-nums sm:text-xl">
					{safetyWindow.startLabel} → {safetyWindow.endLabel}
					{#if safetyWindow.wrapsOvernight}
						<span class="ml-1 rounded-full bg-[#c2d2ff]/60 px-1.5 py-0.5 align-middle text-[10px] font-semibold text-[#1e2b5c]">
							+1d
						</span>
					{/if}
					<span class="mx-1.5 font-normal text-black/25">·</span>
					<span class="whitespace-nowrap text-primary">
						{safetyWindow.times.length} {safetyWindow.times.length === 1 ? 'alarm' : 'alarms'}
					</span>
				</p>
			</div>

			<div class="flex shrink-0 flex-wrap items-center gap-1.5" role="group" aria-label="Backup alarm interval">
				<span class="mr-0.5 text-xs font-medium text-muted-foreground">Every</span>
				{#each backupIntervals as mins}
					<button
						type="button"
						aria-pressed={backupInterval === mins}
						onclick={() => (backupInterval = mins)}
						class="cursor-pointer rounded-full px-3 py-1 text-xs font-semibold tabular-nums transition {backupInterval ===
						mins
							? 'bg-primary text-primary-foreground'
							: 'bg-surface/80 text-foreground/80 ring-1 ring-black/[0.06] hover:text-foreground'}"
					>
						{mins} min
					</button>
				{/each}
			</div>
		</div>

		<!-- Exact Ring Time Pills -->
		<ul class="mt-4 flex flex-wrap gap-2" aria-label="Wake-up safety window alarm times">
			{#each safetyWindow.times as item}
				<li
					class="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-semibold text-foreground tabular-nums ring-1 ring-black/[0.04]"
				>
					<span class="h-1.5 w-1.5 rounded-full bg-primary"></span>
					<span>{item.label}</span>
					{#if item.nextDay}
						<span class="text-[10px] font-medium text-muted-foreground">+1d</span>
					{/if}
				</li>
			{/each}
		</ul>

		<!-- Actions + Product Bridge -->
		<div class="mt-5 flex flex-wrap items-center gap-3">
			<button
				type="button"
				onclick={copyPlan}
				class="inline-flex cursor-pointer items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-foreground ring-1 ring-black/[0.08] transition hover:bg-surface/80 active:scale-[0.98]"
			>
				{#if copied}
					<span class="text-primary">Copied!</span>
				{:else}
					<span>Copy bedtime &amp; alarm plan</span>
				{/if}
			</button>

			<a
				href={customizeHref}
				class="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:text-primary-hover sm:text-sm"
			>
				<span>Customize full window</span>
				<span aria-hidden="true">›</span>
			</a>
		</div>

		<div class="mt-6 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-5 sm:flex-row sm:items-center">
			<p class="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
				Waking up right at your cycle boundary feels lighter—backing it up with a{' '}
				<strong class="font-semibold text-foreground">30-minute repeating alarm window</strong> in
				Clock-It makes sure you never sleep past it or snooze back into deep sleep.
			</p>
			<PlayStoreButton
				campaign={utmCampaign}
				content="sleep_cycle_safety_window"
				label="Set this wake-up window on Android"
				size="md"
				fullWidthMobile={true}
			/>
		</div>
	</div>
</section>
