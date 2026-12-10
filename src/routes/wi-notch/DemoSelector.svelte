<script lang="ts">
	import { tick } from 'svelte';

	let {
		kind,
		options,
		active,
		select
	}: {
		kind: 'feature' | 'demo';
		options: readonly string[];
		active: number;
		select: (index: number) => void;
	} = $props();

	type Selection = { index: number; options: readonly string[] };

	function alignSelection(row: HTMLElement, selection: Selection) {
		let destroyed = false;

		async function align(scroll = true) {
			await tick();
			if (destroyed) return;

			const track = row.firstElementChild as HTMLElement;
			const button = track.querySelectorAll('button')[selection.index];
			if (!button) return;

			track.style.setProperty('--offset', `${button.offsetLeft}px`);
			track.style.setProperty('--size', `${button.offsetWidth}px`);
			track.dataset.positioned = '';

			const left = button.offsetLeft - 6;
			const right = button.offsetLeft + button.offsetWidth + 6;
			const viewportEnd = row.scrollLeft + row.clientWidth;
			const target = left < row.scrollLeft ? left : right - row.clientWidth;
			if (left < row.scrollLeft || right > viewportEnd) {
				const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
				row.scrollTo({ left: target, behavior: scroll && !reduce ? 'smooth' : 'instant' });
			}
		}

		const observer = new ResizeObserver(() => void align(false));
		observer.observe(row);
		observer.observe(row.firstElementChild!);
		void align(false);

		return {
			update(next: Selection) {
				const sameOptions = selection.options === next.options;
				selection = next;
				row.style.setProperty(
					'--indicator-transition',
					sameOptions ? 'transform 200ms ease, width 200ms ease' : 'none'
				);
				void align(sameOptions);
			},
			destroy() {
				destroyed = true;
				observer.disconnect();
			}
		};
	}

	async function handleKey(event: KeyboardEvent, index: number) {
		let next: number;

		switch (event.key) {
			case 'ArrowRight':
				next = (index + 1) % options.length;
				break;
			case 'ArrowLeft':
				next = (index + options.length - 1) % options.length;
				break;
			case 'ArrowDown':
			case 'ArrowUp':
				if (kind === 'feature') return;
				next = (index + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
				break;
			case 'Home':
				next = 0;
				break;
			case 'End':
				next = options.length - 1;
				break;
			default:
				return;
		}

		event.preventDefault();
		const track = (event.currentTarget as HTMLElement).parentElement;
		select(next);
		await tick();
		track?.querySelectorAll('button')[next]?.focus({ preventScroll: true });
	}
</script>

<div
	class="selector"
	class:features={kind === 'feature'}
	role={kind === 'feature' ? 'tablist' : 'radiogroup'}
	aria-label={kind === 'feature' ? 'Features' : 'Recordings'}
	use:alignSelection={{ index: active, options }}
>
	<div class="track" role="presentation">
		{#each options as label, index (label)}
			<button
				type="button"
				id={`${kind}-${index}`}
				role={kind === 'feature' ? 'tab' : 'radio'}
				aria-selected={kind === 'feature' ? active === index : undefined}
				aria-controls={kind === 'feature' ? 'feature-demos' : undefined}
				aria-checked={kind === 'demo' ? active === index : undefined}
				tabindex={active === index ? 0 : -1}
				onclick={() => select(index)}
				onkeydown={(event) => handleKey(event, index)}
			>
				{label}
			</button>
		{/each}
	</div>
</div>

<style>
	.selector {
		overflow-x: auto;
		scrollbar-width: thin;
		scrollbar-color: #465471 transparent;
	}

	.track {
		position: relative;
		display: flex;
		gap: 6px;
		width: max-content;
		min-width: 100%;
		padding: 6px;
		isolation: isolate;
	}

	.track::before {
		position: absolute;
		z-index: -1;
		inset-block: 6px;
		left: 0;
		box-sizing: border-box;
		width: var(--size, 0px);
		transform: translateX(var(--offset, 0px));
		border-radius: 6px;
		background: #26334b;
		box-shadow: inset 0 0 0 1px #415477;
		transition: var(--indicator-transition, none);
		content: '';
	}

	.features .track::before {
		inset-block: auto 3px;
		height: 3px;
		border-inline: 12px solid transparent;
		background: #8bb5ff padding-box;
		box-shadow: none;
	}

	button {
		flex: none;
		min-height: 38px;
		padding: 5px 12px;
		border: 0;
		border-radius: 6px;
		background: transparent;
		color: var(--secondary-text);
		font-size: 0.875rem;
		font-weight: 550;
		white-space: nowrap;
	}

	.features button {
		min-height: 44px;
		font-size: 0.9375rem;
	}

	button:not([aria-selected='true'], [aria-checked='true']):hover {
		background: #b3caff14;
		color: white;
	}

	button[aria-selected='true'],
	button[aria-checked='true'] {
		color: #f3f7ff;
	}

	.track:not([data-positioned]) button[aria-checked='true'] {
		background: #87acfc16;
	}

	@media (max-width: 1120px) {
		.selector {
			overflow-x: scroll;
		}
	}

	button:focus-visible {
		outline: 2px solid #a8c8ff;
		outline-offset: -3px;
	}
</style>
