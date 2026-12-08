<script lang="ts">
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
</script>

<div
	class={boxed
		? 'divide-y divide-border rounded-[24px] border border-border bg-white px-6'
		: 'divide-y divide-border'}
>
	{#each items as item, idx}
		{@const panelId = `${idPrefix}-answer-${idx}`}
		<div class="py-5">
			<button
				type="button"
				onclick={() => (openFaq = openFaq === idx ? null : idx)}
				aria-expanded={openFaq === idx}
				aria-controls={panelId}
				class="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
			>
				<span class="text-[15px] font-semibold text-foreground sm:text-base">
					{item.q}
				</span>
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
