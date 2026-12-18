<script lang="ts">
	import { asset } from '$app/paths';
	import { onMount, tick } from 'svelte';
	import Player from './Player.svelte';
	import Chapter from './Chapter.svelte';
	import { chapters, desktop, type Demo } from './demos';
	import './hexnotch.css';

	const repository = 'https://github.com/HexCore99/hexnotch';
	const release = repository + '/releases/latest';
	let latest = $state<{
		version: string;
		installer?: string;
		portable?: string;
		changelog: string;
	}>();
	const title = $derived(
		`HexNotch${latest ? ' ' + latest.version : ''} — A dynamic notch for Windows 11`
	);
	const controlPanelAvailable = $derived.by(() => {
		if (!latest) return false;
		const [major, minor] = latest.version.slice(1).split('.').map(Number);
		return major > 1 || (major === 1 && minor >= 4);
	});
	const description =
		'Adjust system controls, search apps and files, move clipboard items and customize the clock. Download HexNotch (formerly WiNotch) for Windows 11 x64 as an installer or portable app.';

	async function loadRelease(signal: AbortSignal) {
		const response = await fetch(
			'https://api.github.com/repos/HexCore99/hexnotch/releases/latest',
			{ signal }
		);
		if (!response.ok) return;
		const { tag_name: version, assets, body } = await response.json();
		if (typeof version !== 'string' || !/^v\d+\.\d+\.\d+$/.test(version) || !Array.isArray(assets))
			return;

		const downloadRoot = repository + '/releases/download/' + version + '/';
		function findDownload(pattern: RegExp): string | undefined {
			return assets.find(
				({ name, browser_download_url }: { name: string; browser_download_url: string }) =>
					pattern.test(name) && browser_download_url === downloadRoot + name
			)?.browser_download_url;
		}

		const compare = body?.match(
			/https:\/\/github\.com\/HexCore99\/(?:hexnotch|wi-notch)\/compare\/v\d+\.\d+\.\d+\.\.\.v\d+\.\d+\.\d+/
		)?.[0];
		latest = {
			version,
			installer:
				findDownload(/^HexNotch-Setup-x64\.exe$/) ?? findDownload(/^WiNotch-Setup-x64\.exe$/),
			portable:
				findDownload(/^hexnotch-v.+-windows-x64\.exe$/) ??
				findDownload(/^wi-notch-v.+-windows-x64\.exe$/),
			changelog: compare?.endsWith('...' + version)
				? compare
				: repository + '/releases/tag/' + version
		};
	}

	onMount(() => {
		const controller = new AbortController();
		void loadRelease(controller.signal).catch(() => {
			// The static page links to GitHub's latest release when the API is unavailable.
		});
		return () => controller.abort();
	});

	let dialog: HTMLDialogElement;
	let zoomed = $state(false);
	let paused = $state(true);
	async function zoom(value: boolean) {
		zoomed = value;
		await tick();
		const frame = dialog.querySelector('figure');
		if (frame) frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
	}
	function toggleMovie() {
		const video = dialog.querySelector('video');
		if (video?.paused) void video.play().catch(() => {});
		else video?.pause();
	}

	let film = $state<Demo | 'intro' | null>(null);
	async function openFilm(value: Demo | 'intro') {
		zoomed = false;
		film = value;
		await tick();
		dialog.showModal();
		if (
			value !== 'intro' &&
			!value[0].startsWith('drag-') &&
			matchMedia('(max-width:680px) and (orientation:portrait)').matches
		)
			await zoom(true);
		void dialog
			.querySelector('video')
			?.play()
			.catch(() => {});
	}
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://siabulhassan.com/hexnotch/" />
	<meta name="theme-color" content="#fafaff" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="https://siabulhassan.com/hexnotch/" />
	<meta property="og:image" content="https://siabulhassan.com/hexnotch/social-preview.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="HexNotch winged mascot in a frosted-glass hexagon" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://siabulhassan.com/hexnotch/social-preview.png" />
</svelte:head>

{#snippet brand()}
	<a class="brand" href="#top" aria-label="HexNotch home">
		<img src={asset('hexnotch/hexnotch.png')} width="34" height="34" alt="" />HexNotch
	</a>
{/snippet}

{#snippet download(href: string, label: string)}
	<a class="download" {href}
		><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor"
			><path d="M0 0h8.3v8.3H0zM9.7 0H18v8.3H9.7zM0 9.7h8.3V18H0zM9.7 9.7H18V18H9.7z" /></svg
		>{label}</a
	>
{/snippet}

<div class="hexnotch" id="top">
	<header>
		{@render brand()}
		<nav aria-label="HexNotch">
			<a href="#demos">Features</a>
			<a href="#install">Install</a>
			<a href={repository}>GitHub <span aria-hidden="true">↗</span></a>
		</nav>
	</header>
	<main>
		<section class="opening">
			<h1>HexNotch</h1>
			<p>
				A dynamic notch for Windows 11. Hover over the clock to find files, adjust system controls
				and stay focused.
			</p>
			<div class="actions">
				{@render download('#install', 'Download for Windows')}
				<button class="watch" onclick={() => openFilm('intro')}
					><svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true"
						><circle
							cx="10"
							cy="10"
							r="9"
							stroke="currentColor"
							stroke-width="1.5"
							fill="none"
						/><path fill="currentColor" d="M8 6L14 10 8 14Z" /></svg
					>Watch intro <span>1:36</span></button
				>
			</div>
			<Player clips={desktop} hero suspended={!!film} />
		</section>
		<div id="demos">
			{#each chapters as chapter (chapter.title)}
				<Chapter {chapter} suspended={!!film} enlarge={openFilm} />
			{/each}
		</div>
		<section id="install">
			<div>
				<h2>Get HexNotch</h2>
				<p>
					{#if latest}{latest.version} ·
					{/if}Windows 11 x64
				</p>
				{@render download(
					latest?.installer ?? release,
					latest?.installer ? 'Download installer' : 'View downloads on GitHub'
				)}
				{#if latest}
					<p>
						{#if latest.portable}<a href={latest.portable}>Download portable {latest.version}</a> ·
						{/if}
						<a href={release}>Latest release</a>
					</p>
					<p><a href={latest.changelog}>{latest.version} changelog</a></p>
					{#if !controlPanelAvailable}
						<p>The Control Panel demos preview the upcoming HexNotch 1.4 release.</p>
					{/if}
				{/if}
			</div>
			<ol>
				<li>
					Quit any running copy from the system tray. WiNotch v1.2.0 users can upgrade in place by
					running the new installer. Both downloads are unsigned.
				</li>
				<li>
					Run the installer and open HexNotch from Start. For portable use, save the file in a
					permanent folder and run it there.
				</li>
				<li>Hover over the clock to open the dock. Check Settings → Updates for new versions.</li>
			</ol>
		</section>
	</main>
	<footer>{@render brand()}<a href={repository}>Source on GitHub ↗</a></footer>
	<dialog
		{@attach (node) => {
			dialog = node;
		}}
		aria-label="Video player"
		onclose={() => (film = null)}
	>
		{#if film}
			{@const intro = film === 'intro'}
			<div>
				<span>{film === 'intro' ? 'Introducing HexNotch' : film[1]}</span>
				{#if !intro}
					{#if zoomed}<button class="film-action" onclick={toggleMovie}
							>{paused ? 'Play' : 'Pause'}</button
						>{/if}
					<button class="film-action" onclick={() => zoom(!zoomed)}
						>{zoomed ? 'Fit' : 'Zoom'}</button
					>
				{/if}
				<button aria-label="Close video" onclick={() => dialog.close()}>×</button>
			</div>
			<figure class:zoomed>
				<video
					onpause={() => (paused = true)}
					onplay={() => (paused = false)}
					aria-label={intro ? 'HexNotch introduction' : 'Feature demonstration'}
					controls={!zoomed}
					loop={!intro}
					playsinline
					muted
					poster={film === 'intro'
						? asset('hexnotch/intro/poster.webp')
						: asset(`hexnotch/posters/${film[0]}.webp`)}
				>
					<source
						type="video/webm"
						src={film === 'intro'
							? asset('hexnotch/intro/intro.webm')
							: asset(`hexnotch/features/${film[0]}.webm`)}
					/>
					<source
						type="video/mp4"
						src={film === 'intro'
							? asset('hexnotch/intro/intro.mp4')
							: asset(`hexnotch/features/${film[0]}.mp4`)}
					/>
				</video>
			</figure>
		{/if}
	</dialog>
</div>
