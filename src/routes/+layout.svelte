<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { initAnalytics, trackPageview } from '$lib/analytics';
	import { getHtmlLangForPath } from '$lib/i18n/config';
	import { registerWebMcpTools } from '$lib/webmcp';
	import '../app.css';

	let { children } = $props();

	onMount(() => {
		document.documentElement.lang = getHtmlLangForPath(window.location.pathname);
		initAnalytics();
		trackPageview(window.location.pathname + window.location.search, document.title);
		const unregisterWebMcp = registerWebMcpTools();
		return () => {
			unregisterWebMcp();
		};
	});

	afterNavigate(({ to, from }) => {
		if (!to) return;
		document.documentElement.lang = getHtmlLangForPath(to.url.pathname);
		if (!from) return;
		const path = to.url.pathname + to.url.search;
		trackPageview(path, document.title);
	});
</script>

{@render children()}
