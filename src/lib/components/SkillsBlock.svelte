<script lang="ts">
	import { resolve } from '$app/paths';
	import { projects, skills } from '#lib/data/portfolio.js';
	import SectionHeading from './SectionHeading.svelte';
	import SkillIcon from './SkillIcon.svelte';

	type Skill = (typeof skills)[number]['items'][number];
	const names = skills.flatMap((group) => [...group.items]);
	const accents: Record<Skill, string> = {
		Rust: '#f26b3a',
		TypeScript: '#3178c6',
		JavaScript: '#f7df1e',
		Python: '#ffdc65',
		C: '#6a7bd6',
		'C++': '#6797ee',
		Java: '#f89820',
		SvelteKit: '#ff6936',
		React: '#61dafb',
		'Next.js': '#fff',
		Vite: '#b69cff',
		'Tailwind CSS': '#68d4f5',
		Zustand: '#f0a53a',
		'React Router': '#ff9898',
		GPUI: '#8bd8ff',
		'Tauri 2': '#ffc131',
		raylib: '#fff',
		Express: '#ddd',
		Flask: '#fff',
		MySQL: '#80c9ed',
		SQLite: '#65bbef',
		JWT: '#ffaddb',
		'TensorFlow/Keras': '#ffb164'
	};
	// The project cards show selected highlights, not every dependency.
	const extra: Record<string, Skill[]> = {
		taskora: ['JavaScript', 'Vite', 'Tailwind CSS'],
		quickjudge: ['JavaScript', 'Vite', 'Tailwind CSS', 'React Router'],
		movies: ['React'],
		hexsolve: ['Java']
	};
	const webStack: Skill[] = ['TypeScript', 'SvelteKit', 'Vite'];
	function usedIn(skill: Skill) {
		const links = projects
			.filter((p) => p.tags.includes(skill) || extra[p.id]?.includes(skill))
			.map((p) => ({
				title: p.title,
				href: (p.additional ? resolve('projects/') : '') + '#project-' + p.id
			}));
		if (webStack.includes(skill))
			links.push(
				{ title: 'Portfolio', href: '#top' },
				{ title: 'HexNotch website', href: resolve('hexnotch/') }
			);
		return links;
	}

	let active = $state<Skill>('Rust');
	let pinned = false;
	let associations = $derived(usedIn(active));

	function navigate(event: KeyboardEvent, name: Skill) {
		const i = names.indexOf(name);
		const next: Record<string, number> = {
			ArrowLeft: i - 1,
			ArrowUp: i - 1,
			ArrowRight: i + 1,
			ArrowDown: i + 1,
			Home: 0,
			End: names.length - 1
		};
		const index = next[event.key];
		if (typeof index !== 'number') return;
		event.preventDefault();
		const buttons = (event.currentTarget as HTMLButtonElement)
			.closest('.categories')
			?.querySelectorAll('button');
		buttons?.[(index + names.length) % names.length].focus();
	}
</script>

<div class="layout">
	<div class="title">
		<SectionHeading title="Skills" id="about-title" />
		<p id="skill-hint">Choose a skill to see the projects I used it in.</p>
		<span id="skill-keys" class="sr-only"
			>Use arrow keys to change the skill, then Tab to reach its projects.</span
		>
	</div>
	<div
		class="categories"
		role="toolbar"
		tabindex="-1"
		aria-describedby="skill-hint skill-keys"
		aria-label="Technologies"
		onpointerleave={() => (pinned = false)}
	>
		{#each skills as group (group.title)}
			<div class="category">
				<h3>{group.title}</h3>
				<div class="badges">
					{#each group.items as name (name)}
						<button
							type="button"
							aria-pressed={active === name}
							aria-controls="skill-projects"
							tabindex={active === name ? 0 : -1}
							onpointerenter={(event) => {
								if (event.pointerType === 'mouse' && !pinned) active = name;
							}}
							onfocus={() => (active = name)}
							onclick={() => {
								active = name;
								pinned = true;
							}}
							onkeydown={(event) => navigate(event, name)}
						>
							<span class="icon" style:--skill-background={accents[name]}><SkillIcon {name} /></span
							>
							{name}
						</button>
					{/each}
				</div>
			</div>
		{/each}
	</div>
	<aside id="skill-projects" aria-labelledby="used-heading">
		<h3 id="used-heading">Where I used it</h3>
		<div aria-live="polite" aria-atomic="true">
			{#key active}
				<div class="matches">
					<strong
						><span class="icon" style:--skill-background={accents[active]}
							><SkillIcon name={active} /></span
						>{active}</strong
					>
					<div class="links">
						{#each associations as project (project.href)}
							<a class:wide={project.title.length > 18} href={project.href}
								>{project.title}<span aria-hidden="true">↗</span></a
							>
						{/each}
					</div>
				</div>
			{/key}
		</div>
	</aside>
</div>

<style>
	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		clip-path: inset(50%);
		overflow: hidden;
		white-space: nowrap;
	}
	.layout {
		display: grid;
		grid-template-columns: 155px minmax(0, 1fr) 268px;
		gap: 40px;
		align-items: start;
	}
	.title :global(.section-heading) {
		margin: 0 0 12px;
	}
	.title p {
		font-size: 14px;
		line-height: 1.55;
		color: var(--muted);
	}
	.title :global(h2) {
		font-size: 34px;
		letter-spacing: -1.3px;
	}
	.category {
		--fill: #f2cdb0;
		--edge: #f0a979;
		--shade: #34241f;
		padding: 18px 0 21px;
		border-top: 1px solid var(--line);
	}
	.category:nth-child(2) .badges {
		max-width: 560px;
	}
	.category:first-child {
		padding-top: 0;
		border: 0;
	}
	.category:nth-child(2) {
		--fill: #c8dfc9;
		--edge: #7fd1a0;
		--shade: #1f3029;
	}
	.category:nth-child(3) {
		--fill: #f1dfa4;
		--edge: #f0cf6b;
		--shade: #332f20;
	}
	.category:nth-child(4) {
		--fill: #c9daf0;
		--edge: #7fb2f0;
		--shade: #1e2b3b;
	}
	.category:nth-child(5) {
		--fill: #dccbea;
		--edge: #c29bf0;
		--shade: #30243a;
	}
	h3 {
		font: 600 13px/1.4 var(--mono);
	}
	.badges,
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 10px;
		margin-top: 12px;
	}
	button,
	.icon,
	a,
	strong {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}
	button {
		--stroke: var(--ink);
		padding: 5px 9px 5px 5px;
		border: 2px solid var(--stroke);
		border-radius: 7px;
		font: 600 12px/1.4 var(--mono);
		background: var(--fill);
		box-shadow: 3px 3px var(--stroke);
		color: #14213d;
		min-height: 42px;
		scroll-margin-top: 12px;
	}
	:global(html[data-theme='dark']) button {
		--stroke: var(--edge);
		background: var(--shade);
		color: var(--ink);
	}
	.icon {
		flex: none;
		width: 28px;
		height: 28px;
		border: 1.5px solid #172b44;
		background: var(--skill-background);
		border-radius: 5px;
		justify-content: center;
		color: #14213d;
	}
	button[aria-pressed='true'],
	:global(html[data-theme='dark']) button[aria-pressed='true'] {
		background: var(--ink);
		color: var(--paper);
		box-shadow: none;
		transform: translate(2px, 2px);
	}
	aside {
		position: sticky;
		top: 122px;
		border: 2px solid var(--ink);
		border-radius: 10px;
		background: var(--white);
		box-shadow: 5px 5px var(--ink);
		overflow: hidden;
	}
	aside h3 {
		padding: 12px 16px;
		background: var(--nav-tab-background);
		border-bottom: 2px solid var(--ink);
	}
	.matches {
		padding: 18px;
	}
	strong {
		font-size: 20px;
		letter-spacing: -0.5px;
	}
	.links {
		display: grid;
		gap: 0;
	}
	a {
		font-size: 14px;
		line-height: 1.35;
		font-weight: 600;
		min-height: 43px;
		border-top: 1px solid var(--line);
		text-decoration: none;
		justify-content: space-between;
		padding-block: 6px;
	}
	a span {
		color: var(--blue);
	}
	a:focus-visible {
		outline-offset: -2px;
	}
	@media (hover: hover) and (pointer: fine) {
		button:hover:not([aria-pressed='true']) {
			transform: translateY(-2px);
		}
		a:hover {
			color: var(--blue);
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		button:not(:focus-visible),
		a:not(:focus-visible) {
			transition:
				transform 150ms cubic-bezier(0.23, 1, 0.32, 1),
				background-color 150ms,
				color 150ms,
				box-shadow 150ms;
		}
		.layout:not(:has(:focus-visible)) .matches {
			animation: appear 0.18s cubic-bezier(0.23, 1, 0.32, 1);
		}
		@keyframes appear {
			from {
				opacity: 0.6;
			}
		}
	}
	@media (max-width: 1100px) {
		.layout {
			grid-template-columns: 1fr 255px;
			gap: 25px;
		}
		.title {
			grid-column: 1/-1;
		}
		.title :global(.section-heading) {
			margin: 0 0 6px;
		}
	}
	@media (max-width: 760px) {
		.layout {
			display: flex;
			flex-direction: column;
			align-items: stretch;
			gap: 22px;
		}
		aside {
			order: -1;
			top: calc(94px + env(safe-area-inset-top, 0px));
			z-index: 2;
			box-shadow: 3px 3px var(--ink);
		}
		.title {
			order: -2;
		}
		aside h3 {
			font-size: 12px;
			padding: 10px 12px;
		}
		.matches {
			padding: 10px 12px;
		}
		strong {
			position: absolute;
			top: 8px;
			right: 12px;
			font: 700 12px var(--mono);
		}
		strong .icon {
			width: 22px;
			height: 22px;
		}
		.links {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 6px;
			grid-auto-rows: 36px;
			min-height: 78px;
			align-content: center;
			margin: 0;
		}
		a {
			min-height: 36px;
			gap: 3px;
			border: none;
			font-size: 12px;
			background: var(--tag-background);
			padding: 5px 8px;
			border-radius: 4px;
		}
		button {
			scroll-margin-top: 164px;
		}
	}
	@media (max-width: 760px) {
		a.wide,
		a:only-child {
			grid-column: 1/-1;
		}
		a:only-child {
			justify-content: center;
			gap: 10px;
		}
		.matches {
			padding: 8px 10px;
		}
	}
	@media (max-width: 360px) {
		aside h3,
		strong {
			font-size: 11px;
		}
		strong {
			right: 8px;
		}
		strong .icon {
			display: none;
		}
		a {
			font-size: 11px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		button:hover:not([aria-pressed='true']) {
			transform: none;
		}
	}
</style>
