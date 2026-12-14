<script lang="ts">
	import Player from './Player.svelte';
	import type { Chapter, Demo } from './demos';
	let {
		chapter,
		suspended,
		enlarge
	}: { chapter: Chapter; suspended: boolean; enlarge: (clip: Demo) => void } = $props();
	let index = $state(0);
</script>

<section class="chapter" class:preferences={chapter.settings}>
	<h2>{chapter.title}</h2>
	<div class="tools" role="group" aria-label={chapter.title}>
		{#each chapter.tools as tool, i (tool.name)}
			<button aria-pressed={index === i} onclick={() => (index = i)}>
				<span
					>{tool.name}<svg
						aria-hidden="true"
						width="18"
						height="18"
						viewBox="0 0 18 18"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"><path d="M2 9h14M9 2l7 7-7 7" /></svg
					></span
				>
				{#if index === i}<small>{tool.description}</small>{/if}
			</button>
		{/each}
	</div>
	<p class="detail">{chapter.tools[index].description}</p>
	{#key index}
		<Player clips={chapter.tools[index].clips} settings={chapter.settings} {suspended} {enlarge} />
	{/key}
</section>
