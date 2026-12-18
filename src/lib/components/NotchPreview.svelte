<script lang="ts">
	import { asset, resolve } from '$app/paths';
	const heroDemos = [
		['control-volume', 'Control Panel'],
		['seek', 'Music'],
		['search', 'Search'],
		['copy-files', 'File Shelf'],
		['focus', 'Pomodoro']
	] as const;
	const projectDemos = [
		['control-brightness', 'Quick controls'],
		['performance', 'Performance'],
		['clipboard-search', 'Clipboard'],
		['complete-task', 'Tasks']
	] as const;
	let { hero = false }: { hero?: boolean } = $props();
	const features = $derived(hero ? heroDemos : projectDemos);
	let selected = $state(0);
	let clip = $derived(features[selected][0]);
	let playing = $state(false);
	let video: HTMLVideoElement;
	let paused = false;

	function observe(node: HTMLVideoElement) {
		video = node;
		const motion = matchMedia('(prefers-reduced-motion: reduce)');
		let visible = false;
		let optedIn = false;
		function sync() {
			if (!visible || document.hidden || paused || (motion.matches && !optedIn)) node.pause();
			else
				void node.play().catch(() => {
					/* Manual playback remains available. */
				});
		}
		function preference() {
			optedIn = false;
			sync();
		}
		function started() {
			optedIn = motion.matches;
			if (node === video) playing = true;
		}
		function stopped() {
			if (node === video) playing = false;
		}
		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});
		observer.observe(node);
		node.addEventListener('playing', started);
		node.addEventListener('pause', stopped);
		document.addEventListener('visibilitychange', sync);
		motion.addEventListener('change', preference);
		return () => {
			observer.disconnect();
			node.removeEventListener('playing', started);
			node.removeEventListener('pause', stopped);
			document.removeEventListener('visibilitychange', sync);
			motion.removeEventListener('change', preference);
			node.pause();
		};
	}
	function toggle() {
		paused = !video.paused;
		if (paused) video.pause();
		else void video.play().catch(() => {});
	}
</script>

<div class="preview" class:hero class:playing>
	<a
		href={resolve('hexnotch/')}
		aria-label={hero ? 'Explore HexNotch for Windows 11' : 'Open the HexNotch website'}
	>
		{#if hero}<span class="bar"
				><span class="dots" aria-hidden="true"></span>HexNotch<span aria-hidden="true">↗</span
				></span
			>{/if}
		<span class="screen" class:shelf={clip === 'copy-files'}>
			{#key clip}
				<video
					{@attach observe}
					muted
					loop
					playsinline
					preload="none"
					aria-label={features[selected][1] + ' demo'}
					poster={asset(`hexnotch/posters/${clip}.webp`)}
				>
					<source src={asset(`hexnotch/features/${clip}.webm`)} type="video/webm" />
					<source src={asset(`hexnotch/features/${clip}.mp4`)} type="video/mp4" />
				</video>
			{/key}
		</span>
	</a>
	<div class="controls" role="group" aria-label={hero ? 'HexNotch previews' : 'HexNotch demos'}>
		{#each features as demo, i (demo[0])}
			<button
				aria-pressed={selected === i}
				onclick={() => {
					if (i !== selected) {
						playing = false;
						selected = i;
					}
				}}>{demo[1]}</button
			>
		{/each}
		<button
			class="toggle"
			aria-label={(playing ? 'Pause' : 'Play') + ' HexNotch ' + (hero ? 'preview' : 'demo')}
			onclick={toggle}
		>
			<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"
				><path d={playing ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M3 1L15 8 3 15z'} /></svg
			>
		</button>
	</div>
</div>

<style>
	.preview {
		color: #182a41;
		background: #e8eef2;
		overflow: hidden;
		border: 2px solid #142337;
		border-radius: 10px;
		box-shadow: 5px 6px 0 #10203845;
	}
	a {
		display: block;
		text-decoration: none;
	}
	a:focus-visible,
	button:focus-visible {
		outline: 3px solid #4568df;
		outline-offset: -4px;
	}
	.bar,
	.controls {
		display: flex;
		align-items: center;
		font-weight: 650;
	}
	.bar {
		justify-content: space-between;
		padding: 0 16px;
		height: 40px;
		background: #192c45;
		color: #fff;
	}
	.dots {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #ffa985;
		box-shadow:
			12px 0 #9db3ce,
			24px 0 #9db3ce;
		margin-right: 24px;
	}
	.bar span:last-child {
		font-size: 20px;
	}
	.screen {
		display: block;
		overflow: hidden;
	}
	video {
		display: block;
		width: 130%;
		margin-left: -15%;
		aspect-ratio: 2;
	}
	.hero .screen:not(.shelf) {
		isolation: isolate;
		background:
			linear-gradient(#ffffffcc, #ffffff77 60%, transparent 90%),
			center / cover url('/hexnotch/alpine.webp');
	}
	.hero .screen:not(.shelf) video {
		mix-blend-mode: multiply;
	}
	.controls {
		gap: 4px;
		padding: 6px 10px;
		border-top: 1px solid #b1bfcc;
		background: #faf9f4;
		font: 600 13px var(--mono);
	}
	.controls {
		padding-inline: 6px;
		container-type: inline-size;
	}
	button {
		border: 0;
		background: none;
		padding: 0 10px;
		min-height: 40px;
		border-radius: 5px;
		transition:
			transform 150ms cubic-bezier(0.23, 1, 0.32, 1),
			background-color 180ms;
	}
	button[aria-pressed='true'] {
		background: #192c45;
		color: white;
	}
	button:active {
		transform: scale(0.97);
	}
	.toggle {
		margin-left: auto;
		display: grid;
		place-items: center;
		min-width: 40px;
	}
	@media (hover: hover) and (pointer: fine) {
		button:hover:not([aria-pressed='true']) {
			background: #e3e9f6;
		}
		a:hover .bar {
			color: #ffb18d;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.preview:not(:has(:focus-visible)) video {
			animation: change 0.22s cubic-bezier(0.23, 1, 0.32, 1);
		}
		@keyframes change {
			from {
				opacity: 0.65;
			}
		}
	}
	@media (max-width: 520px) {
		.controls {
			font-size: 12px;
			gap: 1px;
			padding: 4px;
		}
		button {
			padding: 0 6px;
		}
		.bar {
			height: 34px;
		}
	}

	.hero .screen {
		aspect-ratio: 100/65;
	}
	.controls button:not(.toggle) {
		flex: 1 0 auto;
		white-space: nowrap;
		padding-inline: clamp(2px, 1.3cqi, 10px);
		font-size: clamp(10px, 3.35cqi, 13px);
	}
	.controls .toggle {
		padding: 0;
		min-width: 32px;
	}
	@media (prefers-reduced-motion: reduce) {
		button {
			transition: none;
		}
		button:active {
			transform: none;
		}
	}
</style>
