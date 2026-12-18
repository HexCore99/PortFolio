<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { asset } from '$app/paths';

	let { children } = $props();
	const faviconHref = $derived(
		page.route.id === '/hexnotch' ? asset('hexnotch/favicon.ico') : `${asset('favicon.svg')}?v=2`
	);
</script>

<svelte:head>
	<link
		rel="icon"
		type={page.route.id === '/hexnotch' ? 'image/x-icon' : 'image/svg+xml'}
		href={faviconHref}
	/>
</svelte:head>
{@render children()}
