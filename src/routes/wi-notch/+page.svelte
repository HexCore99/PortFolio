<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { onMount, tick } from 'svelte';
	import DemoSelector from './DemoSelector.svelte';
	import { demos, features } from './demos';
	import './wi-notch.css';

	const repository = 'https://github.com/HexCore99/wi-notch';
	const release = `${repository}/releases/latest`;
	const still = asset('wi-notch/page-navigation.webp');

	type Clip = { demo: (typeof demos)[number]; request: number };

	let featureIndex = $state(0);
	let demoIndex = $state(0);
	let featureDemos = $derived(demos.filter((demo) => demo.feature === features[featureIndex]));
	let selected = $derived(featureDemos[demoIndex]);
	let front = $state.raw<Clip>({ demo: demos[0], request: 0 });
	let pending = $state.raw<Clip | null>(null);
	let outgoing = $state.raw<Clip | null>(null);
	let stage: HTMLDivElement;
	let request = 0;
	let reducedMotion = $state(false);
	let playing = $state(false);
	let muted = $state(true);
	let failed = $state(false);

	function currentVideo() {
		return stage.querySelector<HTMLVideoElement>('video[data-front]')!;
	}

	async function play(video: HTMLVideoElement) {
		try {
			await video.play();
		} catch {
			// Playback can be blocked or interrupted by another selection. The play button stays available.
		}
	}

	onMount(() => {
		const preference = matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = preference.matches;

		const updatePreference = () => {
			reducedMotion = preference.matches;
			if (reducedMotion) {
				currentVideo().pause();
				outgoing = null;
			}
		};
		preference.addEventListener('change', updatePreference);
		if (!reducedMotion) void play(currentVideo());

		return () => preference.removeEventListener('change', updatePreference);
	});

	function selectFeature(index: number) {
		if (index === featureIndex) return;
		featureIndex = index;
		selectDemo(0);
	}

	function selectDemo(index: number) {
		demoIndex = index;
		const demo = featureDemos[index];
		const video = currentVideo();
		video.pause();
		playing = false;

		if (demo === front.demo && !failed) {
			pending = null;
			video.currentTime = 0;
			if (!reducedMotion) void play(video);
			return;
		}

		failed = false;
		pending = { demo, request: ++request };
	}

	async function showReadyClip(clip: Clip, video: HTMLVideoElement) {
		if (pending?.request !== clip.request) return;

		outgoing = reducedMotion ? null : front;
		front = clip;
		pending = null;

		await tick();
		if (front.request === clip.request && !pending && !reducedMotion) void play(video);
	}

	function syncPlayback(clip: Clip, video: HTMLVideoElement) {
		if (clip.request === front.request) playing = !video.paused;
	}

	function handleMediaError(clip: Clip) {
		if (pending?.request === clip.request) {
			pending = null;
		} else if (pending || clip.request !== front.request) {
			return;
		}
		failed = true;
	}

	function togglePlayback() {
		const video = currentVideo();
		if (video.paused) void play(video);
		else video.pause();
	}
</script>

<svelte:head>
	<title>wi-notch — A desktop notch for Windows 11</title>
	<meta
		name="description"
		content="Explore wi-notch, a Windows 11 desktop overlay for media, notifications, prayer times, and Pomodoro. Watch the demos and download the portable app."
	/>
	<link rel="canonical" href="https://siabulhassan.com/wi-notch/" />
	<meta name="theme-color" content="#0e1420" />
	<meta property="og:title" content="wi-notch — A desktop notch for Windows 11" />
	<meta
		property="og:description"
		content="Watch wi-notch in action and download the portable app for Windows 11."
	/>
	<meta property="og:url" content="https://siabulhassan.com/wi-notch/" />
	<meta property="og:image" content="https://siabulhassan.com/wi-notch/page-navigation.webp" />
	<meta
		property="og:image:alt"
		content="The wi-notch music view with album art and playback controls."
	/>
</svelte:head>

<div class="wi-notch-page">
	<header class="notch-header wn-width">
		<a class="notch-brand" href={resolve('/wi-notch')}>
			<span class="notch-mark" aria-hidden="true"><span></span></span>
			wi-notch
		</a>
		<a class="portfolio-link" href={resolve('/')}>Portfolio <span aria-hidden="true">↗</span></a>
	</header>

	<main class="wn-width">
		<section class="notch-hero" aria-labelledby="notch-title">
			<div>
				<h1 id="notch-title">wi-notch</h1>
				<p class="hero-lead">
					Hover over the clock at the top of your Windows 11 display to open media controls,
					notifications, prayer times, and a Pomodoro timer.
				</p>
				<div class="notch-actions">
					<a class="download-link" href={release}>
						<span class="windows-mark" aria-hidden="true"></span> Download for Windows
					</a>
					<a class="demo-jump" href="#demos">Explore demos <span aria-hidden="true">↓</span></a>
				</div>
			</div>
			<div class="hero-capture">
				<img
					src={still}
					alt="wi-notch expanded to show the current song, album art, and playback controls"
					width="448"
					height="216"
				/>
			</div>
		</section>

		<section id="demos" class="notch-gallery" aria-labelledby="gallery-title">
			<h2 id="gallery-title">Demo gallery</h2>

			<div class="gallery-shell">
				<div class="feature-row">
					<DemoSelector
						kind="feature"
						options={features}
						active={featureIndex}
						select={selectFeature}
					/>
				</div>
				<div id="feature-demos" role="tabpanel" aria-labelledby={`feature-${featureIndex}`}>
					<div class="demo-row">
						<DemoSelector
							kind="demo"
							options={featureDemos.map((demo) => demo.label)}
							active={demoIndex}
							select={selectDemo}
						/>
					</div>
					<figure class="notch-player">
						<div class="player-stage" bind:this={stage}>
							{#each [outgoing, front, pending].filter((clip) => clip !== null) as clip (clip.request)}
								{@const isFront = clip.request === front.request}
								<div
									class="video-layer"
									class:waiting={clip.request === pending?.request}
									class:arriving={isFront && outgoing}
									onanimationend={() => {
										if (isFront) outgoing = null;
									}}
								>
									<video
										src={asset(clip.demo.path)}
										poster={clip.request === 0 ? still : undefined}
										data-front={isFront ? '' : undefined}
										aria-hidden="true"
										preload="auto"
										{muted}
										playsinline
										loop
										onloadeddata={(event) => showReadyClip(clip, event.currentTarget)}
										onplay={(event) => syncPlayback(clip, event.currentTarget)}
										onpause={(event) => syncPlayback(clip, event.currentTarget)}
										onerror={() => handleMediaError(clip)}
									></video>
								</div>
							{/each}
						</div>
						<figcaption class="player-caption">
							<div class="clip-description" aria-live="polite" aria-atomic="true">
								<h3>{selected.label}</h3>
								<p>{selected.description}</p>
							</div>
							<div class="playback">
								{#if failed}
									<span role="status">Couldn’t load the recording.</span>
									<button type="button" onclick={() => selectDemo(demoIndex)}>Retry</button>
								{:else}
									<span class="sr-only" role="status">{pending ? 'Loading…' : ''}</span>
									{#if selected.hasAudio}
										<button
											type="button"
											onclick={() => (muted = !muted)}
											disabled={pending !== null}
										>
											{muted ? 'Unmute' : 'Mute'}
										</button>
									{/if}
									<button type="button" onclick={togglePlayback} disabled={pending !== null}>
										<span class="playback-icon" class:paused={!playing} aria-hidden="true"></span>
										{playing ? 'Pause' : 'Play'}
									</button>
								{/if}
							</div>
						</figcaption>
					</figure>
				</div>
			</div>
		</section>

		<section class="notch-install" aria-labelledby="install-title">
			<div class="install-heading">
				<h2 id="install-title">Install wi-notch</h2>
				<p>Windows 11 x64 · Portable, unsigned executable</p>
			</div>
			<div>
				<ol>
					<li>
						Download the file ending in <code>-windows-x64.exe</code> from the latest release.
					</li>
					<li>Open the downloaded executable to launch wi-notch.</li>
					<li>Hover over the clock at the top of your display to open the notch.</li>
				</ol>
				<div class="install-links">
					<a href={release}>Latest GitHub release <span aria-hidden="true">↗</span></a>
					<a href={repository}>Source repository <span aria-hidden="true">↗</span></a>
				</div>
			</div>
		</section>
	</main>
</div>
