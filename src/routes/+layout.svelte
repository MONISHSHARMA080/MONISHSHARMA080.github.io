<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { initAnalytics, trackPageview } from '$lib/analytics';
	import { registerWebMcpTools } from '$lib/webmcp';
	import '../app.css';

	let { children } = $props();

	onMount(() => {
		initAnalytics();
		trackPageview(window.location.pathname + window.location.search, document.title);
		const unregisterWebMcp = registerWebMcpTools();
		return () => {
			unregisterWebMcp();
		};
	});

	afterNavigate(({ to, from }) => {
		if (!from || !to) return;
		const path = to.url.pathname + to.url.search;
		trackPageview(path, document.title);
	});
</script>

{@render children()}
