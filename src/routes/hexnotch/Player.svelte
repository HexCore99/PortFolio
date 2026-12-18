<script lang="ts">
	import { slideSelection } from './selection';
	import { asset } from '$app/paths';
	import type { Demo } from './demos';

	let {
		clips,
		hero = false,
		settings = false,
		suspended = false,
		enlarge
	}: {
		clips: readonly Demo[];
		hero?: boolean;
		settings?: boolean;
		suspended?: boolean;
		enlarge?: (clip: Demo) => void;
	} = $props();

	let selected = $state(0);
	let clip = $derived(clips[selected]);
	let video: HTMLVideoElement;
	let playing = $state(false);
	let failed = $state(false);
	let manualPause = false;

	function watch(node: HTMLVideoElement, blocked: boolean) {
		video = node;
		const motion = matchMedia('(prefers-reduced-motion: reduce)');
		let visible = false;
		let requested = false;
		function sync() {
			if (!visible || document.hidden || blocked || manualPause || (motion.matches && !requested)) {
				node.pause();
			} else {
				void node.play().catch(() => {
					/* Browser autoplay policies may require the play control. */
				});
			}
		}
		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});
		observer.observe(node.parentElement!);
		function preference() {
			requested = false;
			sync();
		}
		motion.addEventListener('change', preference);
		document.addEventListener('visibilitychange', sync);
		function intent() {
			requested = motion.matches;
			manualPause = false;
		}
		node.addEventListener('play', intent);

		return () => {
			observer.disconnect();
			node.removeEventListener('play', intent);
			motion.removeEventListener('change', preference);
			document.removeEventListener('visibilitychange', sync);
			node.pause();
		};
	}
	function toggle() {
		if (failed) {
			video.load();
			failed = false;
		}
		if (video.paused) {
			manualPause = false;
			void video.play().catch(() => {});
		} else {
			manualPause = true;
			video.pause();
		}
	}
</script>

<div
	class="player"
	class:hero
	class:settings={settings || clip[0] === 'flyout-option' || clip[0] === 'flyout-current'}
	class:flyout={clip[0] === 'flyout-current'}
	class:transfer={clip[0].startsWith('drag-')}
>
	<div class="surface">
		{#key clip[0]}
			<video
				{@attach (node) => watch(node, suspended)}
				muted
				loop
				playsinline
				preload="none"
				poster={asset(`hexnotch/posters/${clip[0]}.webp`)}
				aria-label={clip[1] + ' demonstration'}
				onplaying={(e) => {
					if (video === e.currentTarget) playing = true;
				}}
				onpause={(e) => {
					if (video === e.currentTarget) playing = false;
				}}
				onerror={(e) => {
					if (video === e.currentTarget) {
						failed = true;
						playing = false;
					}
				}}
			>
				<source src={asset(`hexnotch/features/${clip[0]}.webm`)} type="video/webm" />
				<source
					src={asset(`hexnotch/features/${clip[0]}.mp4`)}
					type="video/mp4"
					onerror={(event) => {
						if (event.currentTarget.parentElement === video) failed = true;
					}}
				/>
			</video>
		{/key}
		<div class="transport" class:failed>
			<button
				onclick={toggle}
				aria-label={failed ? 'Retry recording' : playing ? 'Pause recording' : 'Play recording'}
			>
				{#if failed}Retry{:else}
					<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"
						><path d={playing ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M3 1L15 8 3 15z'} /></svg
					>
					{#if !hero}<span>{playing ? 'Pause' : 'Play'}</span>{/if}
				{/if}
			</button>
			{#if enlarge}
				<button onclick={() => enlarge?.(clip)} aria-label="Enlarge recording">
					<svg
						width="17"
						height="17"
						viewBox="0 0 20 20"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						aria-hidden="true"><path d="M2 8V2H8M12 2H18V8M18 12V18H12M8 18H2V12" /></svg
					><span>Enlarge</span>
				</button>
			{/if}
		</div>
	</div>
	{#if clips.length > 1}
		<div class="choices" role="group" aria-label={hero ? 'Desktop previews' : 'Demonstrations'}>
			{#each clips as demo, i (demo[0])}
				<button
					aria-pressed={selected === i}
					onclick={(event) => {
						if (i !== selected) {
							void slideSelection(event.currentTarget);
							playing = false;
							failed = false;
							selected = i;
						}
					}}
				>
					{#if selected === i}<i class="selection" aria-hidden="true"></i>{/if}
					<span>
						{#if hero}<svg
								aria-hidden="true"
								width="17"
								height="17"
								viewBox="0 0 20 20"
								fill="none"
								stroke="currentColor"
								stroke-width="1.65"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path
									d={[
										'M7 15V5L17 3V13M7 15A2.5 2.5 0 1 1 2 15A2.5 2.5 0 1 1 7 15M17 13A2.5 2.5 0 1 1 12 13A2.5 2.5 0 1 1 17 13',
										'M14 8A6 6 0 1 1 2 8A6 6 0 1 1 14 8M13 13L18 18',
										'M17 11A7 7 0 1 1 3 11A7 7 0 1 1 17 11M8 1H12M10 11L13 8',
										'M2 17H18M4 13V9M10 13V3M16 13V6'
									][i]}
								/></svg
							>{/if}
						{demo[1]}</span
					>
				</button>
			{/each}
		</div>
	{/if}
</div>
