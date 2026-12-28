<script lang="ts">
	import { trackEvent } from '$lib/analytics';

	export interface FaqItem {
		q: string;
		a: string;
	}

	interface Props {
		items: readonly FaqItem[];
		idPrefix?: string;
		boxed?: boolean;
	}

	let { items, idPrefix = 'faq', boxed = true }: Props = $props();
	let openFaq = $state<number | null>(0);

	function toggleItem(idx: number, question: string) {
		const isOpening = openFaq !== idx;
		openFaq = isOpening ? idx : null;
		if (isOpening) {
			trackEvent('faq_open', { label: question.slice(0, 60) });
		}
	}
</script>

<div
	class={boxed
		? 'divide-y divide-border rounded-[24px] border border-border bg-white px-6'
		: 'divide-y divide-border'}
>
	{#each items as item, idx}
		{@const panelId = `${idPrefix}-answer-${idx}`}
		<div class="py-5">
			<h3 class="text-[15px] font-semibold text-foreground sm:text-base">
				<button
					type="button"
					onclick={() => toggleItem(idx, item.q)}
					aria-expanded={openFaq === idx}
					aria-controls={panelId}
					class="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
				>
					<span>{item.q}</span>
					<span
						class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-base font-medium text-muted-foreground transition-transform duration-200 {openFaq ===
						idx
							? 'rotate-45 text-foreground'
							: ''}"
						aria-hidden="true"
					>
						+
					</span>
				</button>
			</h3>
			<p
				id={panelId}
				hidden={openFaq !== idx}
				class="mt-3 pr-8 text-[15px] leading-relaxed text-muted-foreground"
			>
				{item.a}
			</p>
		</div>
	{/each}
</div>
