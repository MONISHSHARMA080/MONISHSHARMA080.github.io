<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { initAnalytics, trackPageview } from '$lib/analytics';
	import '../app.css';

	let { children } = $props();

	onMount(() => {
		initAnalytics();
		trackPageview(window.location.pathname + window.location.search, document.title);
	});

	afterNavigate(({ to, from }) => {
		if (!from || !to) return;
		const path = to.url.pathname + to.url.search;
		trackPageview(path, document.title);
	});
</script>

{@render children()}
