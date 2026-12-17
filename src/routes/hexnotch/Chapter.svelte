<script lang="ts">
	import { slideSelection } from './selection';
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
			<button
				aria-pressed={index === i}
				onclick={(event) => {
					if (index === i) return;
					void slideSelection(event.currentTarget);
					index = i;
				}}
			>
				<span class="tool-name"
					>{#if index === i}<i class="selection" aria-hidden="true"></i>{/if}{tool.name}<svg
						aria-hidden="true"
						width="18"
						height="18"
						viewBox="0 0 18 18"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"><path d="M2 9h14M9 2l7 7-7 7" /></svg
					></span
				>
				<span class="summary" aria-hidden={index !== i}
					><small><span>{tool.description}</span></small></span
				>
			</button>
		{/each}
	</div>
	<p class="detail">{chapter.tools[index].description}</p>
	{#key index}
		<Player
			clips={chapter.tools[index].clips}
			settings={chapter.tools[index].settings ?? chapter.settings}
			{suspended}
			{enlarge}
		/>
	{/key}
</section>
