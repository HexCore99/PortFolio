<script lang="ts">
	import { asset } from '$app/paths';
	import { tick } from 'svelte';
	import Player from './Player.svelte';
	import Chapter from './Chapter.svelte';
	import { chapters, desktop, type Demo } from './demos';
	import './wi-notch.css';

	const repository = 'https://github.com/HexCore99/wi-notch';
	const release = repository + '/releases/latest';
	const version = 'v0.9.6';
	const installer = release + '/download/Winoch-Setup-x64.exe';
	const portable = repository + `/releases/download/${version}/wi-notch-${version}-windows-x64.exe`;
	const title = `WiNotch ${version} — A dynamic notch for Windows 11`;
	const description = `Drag from clipboard history, move files with File Shelf and customize the clock. Download WiNotch ${version} for Windows 11 x64 as an installer or portable app.`;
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
	<link rel="canonical" href="https://siabulhassan.com/wi-notch/" />
	<meta name="theme-color" content="#fafaff" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="https://siabulhassan.com/wi-notch/" />
	<meta property="og:image" content="https://siabulhassan.com/wi-notch/intro/poster.webp" />
	<meta
		property="og:image:alt"
		content="WiNotch clock with the Ribbon indicator above the WiNotch title"
	/>
</svelte:head>

{#snippet brand()}
	<a class="brand" href="#top" aria-label="WiNotch home">
		<svg width="38" height="26" viewBox="0 0 38 26" aria-hidden="true"
			><path fill="currentColor" d="M0 2H38Q35 2 35 6V17Q35 24 28 24H10Q3 24 3 17V6Q3 2 0 2" /><path
				stroke="#c4b4ff"
				stroke-linecap="round"
				stroke-width="2.3"
				d="M11 12v2m4-5v8m4-11v13m4-9v6m4-4v2"
			/></svg
		>WiNotch
	</a>
{/snippet}

{#snippet download(href: string, label: string)}
	<a class="download" {href}
		><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor"
			><path d="M0 0h8.3v8.3H0zM9.7 0H18v8.3H9.7zM0 9.7h8.3V18H0zM9.7 9.7H18V18H9.7z" /></svg
		>{label}</a
	>
{/snippet}

<div class="winotch" id="top">
	<header>
		{@render brand()}
		<nav aria-label="WiNotch">
			<a href="#demos">Features</a>
			<a href="#install">Install</a>
			<a href={repository}>GitHub <span aria-hidden="true">↗</span></a>
		</nav>
	</header>
	<main>
		<section class="opening">
			<h1>WiNotch</h1>
			<p>
				A dynamic notch for Windows 11. Hover over the clock to find files, control music and stay
				focused.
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
					>Watch intro <span>0:43</span></button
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
				<h2>Get WiNotch</h2>
				<p>{version} · Windows 11 x64</p>
				{@render download(installer, 'Download installer')}
				<p>
					<a href={portable}>Download portable {version}</a> · <a href={release}>Latest release</a>
				</p>
				<p>
					<a href={repository + '/compare/v0.9.5...' + version}>{version} changelog</a><br />More
					reliable restarts when switching permissions.
				</p>
			</div>
			<ol>
				<li>Quit any running copy from the system tray. Both downloads are unsigned.</li>
				<li>
					Run <strong>Winoch-Setup-x64.exe</strong> and open Winoch from Start. For portable use, save
					the file in a permanent folder and run it there.
				</li>
				<li>Hover over the clock to open the dock. Check Settings → Update for new versions.</li>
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
				<span>{film === 'intro' ? 'Introducing WiNotch' : film[1]}</span>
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
					aria-label={intro ? 'WiNotch introduction' : 'Feature demonstration'}
					controls={!zoomed}
					loop={!intro}
					playsinline
					muted
					poster={film === 'intro'
						? asset('wi-notch/intro/poster.webp')
						: asset(`wi-notch/posters/${film[0]}.webp`)}
				>
					<source
						type="video/webm"
						src={film === 'intro'
							? asset('wi-notch/intro/intro.webm')
							: asset(`wi-notch/features/${film[0]}.webm`)}
					/>
					<source
						type="video/mp4"
						src={film === 'intro'
							? asset('wi-notch/intro/intro.mp4')
							: asset(`wi-notch/features/${film[0]}.mp4`)}
					/>
				</video>
			</figure>
		{/if}
	</dialog>
</div>
