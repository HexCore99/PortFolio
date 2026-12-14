<script lang="ts">
	import NotchPreview from './NotchPreview.svelte';
</script>

<div class="bench">
	<span class="tag" aria-hidden="true"><b>✳</b> Make it useful.</span>
	<svg class="spark" viewBox="0 0 100 100" aria-hidden="true"
		><path
			d="M50 0 58 32 85 15 68 42 100 50 68 58 85 85 58 68 50 100 42 68 15 85 32 58 0 50 32 42 15 15 42 32Z"
			fill="currentColor"
		/></svg
	>
	<div class="window"><NotchPreview hero /></div>
</div>

<style>
	.bench {
		position: relative;
		width: 100%;
		max-width: 530px;
		justify-self: center;
		isolation: isolate;
		padding: 16% 3% 5%;
	}
	.bench::before {
		content: '';
		position: absolute;
		inset: 8% 3% 2% 6%;
		border-radius: 50% 42% 45% 38%;
		transform: rotate(-9deg);
		background: var(--blue-soft);
		z-index: -1;
	}
	.window {
		transform: rotate(-2.5deg);
		transition: transform 0.25s cubic-bezier(0.23, 1, 0.32, 1);
	}
	.tag {
		position: absolute;
		top: 1%;
		left: 2%;
		display: flex;
		align-items: center;
		gap: 9px;
		background: var(--white);
		border: 1px solid var(--ink);
		border-radius: 28px;
		padding: 8px 16px;
		font-size: 14px;
		transform: rotate(-6deg);
	}
	.tag b {
		color: var(--blue);
		font-size: 21px;
	}
	.spark {
		position: absolute;
		pointer-events: none;
		width: 17%;
		right: 2%;
		top: 0;
		color: var(--blue);
	}
	@media (prefers-reduced-motion: no-preference) {
		.bench {
			animation: wave 5.8s ease-in-out infinite;
		}
		.bench:has(:focus-visible, :global(.preview:not(.playing))) {
			animation-play-state: paused;
		}
		@keyframes wave {
			0%,
			100% {
				transform: translateY(1.1%) rotate(-0.65deg);
			}
			50% {
				transform: translateY(-1.1%) rotate(0.65deg);
			}
		}
		.window {
			animation: arrive 760ms cubic-bezier(0.22, 1, 0.36, 1);
		}
		.spark {
			animation: pop 620ms 150ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
			transition: transform 480ms cubic-bezier(0.22, 1, 0.36, 1);
		}
		.bench:has(:focus-visible) .spark {
			transform: rotate(45deg) scale(1.1);
		}
		@keyframes arrive {
			from {
				translate: 0 24px;
				rotate: 5deg;
				scale: 0.95;
			}
			62% {
				translate: 0 -4px;
				rotate: -1deg;
				scale: 1.006;
			}
			to {
				translate: 0;
				rotate: 0deg;
				scale: 1;
			}
		}
		@keyframes pop {
			from {
				scale: 0;
				rotate: -65deg;
			}
			65% {
				scale: 1.14;
			}
			to {
				scale: 1;
				rotate: 0deg;
			}
		}
	}
	@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		.bench:has(:global(.controls:hover)) {
			animation-play-state: paused;
		}
		.bench:hover .spark {
			transform: rotate(45deg) scale(1.1);
		}
		.window:hover {
			transform: rotate(-1deg) translateY(-3px);
		}
	}
	@media (max-width: 520px) {
		.tag {
			font-size: 12px;
			padding: 4px 10px;
		}
		.bench {
			padding: 17% 1% 4%;
		}
	}
</style>
