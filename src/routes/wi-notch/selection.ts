import { tick } from 'svelte';

// Measure the moving highlight before Svelte swaps it, including any in-flight transform.
export async function slideSelection(button: HTMLButtonElement) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	const group = button.parentElement!;
	const previous = group.querySelector('.selection')?.getBoundingClientRect();
	if (!previous) return;

	await tick();
	const marker = button.querySelector('.selection');
	if (!marker) return;
	const next = marker.getBoundingClientRect();
	if (!next.width || !next.height) return;

	const x = previous.left - next.left;
	const y = previous.top - next.top;
	const scale = previous.width / next.width;
	marker.animate(
		[{ transform: `translate(${x}px, ${y}px) scaleX(${scale})` }, { transform: 'none' }],
		{ duration: 380, easing: 'cubic-bezier(0.22, 1, 0.32, 1)' }
	);
}
