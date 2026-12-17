<script lang="ts">
	import Navigation from '#lib/components/Navigation.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
	import SkillsBlock from '#lib/components/SkillsBlock.svelte';
	import EducationBlock from '#lib/components/EducationBlock.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import ExperienceBlock from '#lib/components/ExperienceBlock.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { projects } from '#lib/data/portfolio.js';
	import PageMetadata from '#lib/components/PageMetadata.svelte';
	import { resolve } from '$app/paths';
	const description =
		'Siabul Hassan builds practical software across web, desktop, and systems. Explore HexNotch, Taskora, WhoLocks, full-stack applications, and C++ projects.';
</script>

<PageMetadata title="Siabul Hassan — Software Engineer" {description} path="/" />
<svelte:head>
	<meta name="theme-color" content="#f6f3ea" />
</svelte:head>

<div id="top"></div>
<a class="skip-link" href="#main">Skip to content</a>
<Navigation />
<main id="main" tabindex="-1">
	<Hero />
	<section id="work" class="work-section section" aria-labelledby="work-title">
		<div class="container work-layout">
			<div class="section-rail"><SectionHeading id="work-title" title="Top Work" /></div>
			<div class="work-content">
				{#each projects.filter((project) => project.featured) as project (project.id)}<ProjectCard
						{project}
					/>{/each}
				<div class="project-grid">
					{#each projects.filter((project) => !project.featured && !project.additional) as project (project.id)}<ProjectCard
							{project}
						/>{/each}
				</div>
				<div class="view-more">
					<a
						class="button button-primary"
						href={resolve('projects/')}
						aria-label="View More projects">View More</a
					>
				</div>
			</div>
		</div>
	</section>
	<section
		id="experience"
		class="section container work-layout experience-section"
		aria-labelledby="experience-title"
	>
		<div class="section-rail"><SectionHeading id="experience-title" title="Experience" /></div>
		<ExperienceBlock />
	</section>
	<section id="about" class="section container skills-section" aria-labelledby="about-title">
		<SkillsBlock />
	</section>
	<section
		class="section container work-layout education-section"
		aria-labelledby="education-title"
	>
		<div class="section-rail"><SectionHeading id="education-title" title="Education" /></div>
		<EducationBlock />
	</section>
</main>
<Footer />

<style>
	.education-section,
	#about {
		padding-top: 0;
	}
	.work-layout {
		display: grid;
		grid-template-columns: 200px minmax(0, 1fr);
		gap: 40px;
		align-items: start;
	}
	.work-content {
		min-width: 0;
	}
	.section-rail {
		position: sticky;
		top: 120px;
		align-self: start;
	}
	.section-rail :global(.section-heading) {
		margin: 0;
	}
	.section-rail :global(h2) {
		max-width: 180px;
		font-size: 34px;
		line-height: 1.12;
		letter-spacing: -1.3px;
	}
	@media (max-width: 1100px) {
		.work-layout {
			grid-template-columns: 150px minmax(0, 1fr);
			gap: 28px;
		}
		.section-rail :global(h2) {
			font-size: 29px;
			max-width: 150px;
		}
	}
	@media (max-width: 1100px) {
		.work-layout {
			grid-template-columns: 1fr;
			gap: 30px;
		}
		.section-rail {
			position: static;
		}
		.section-rail :global(h2) {
			max-width: none;
			font-size: 36px;
		}
	}
	@media (max-width: 600px) {
		.section-rail :global(h2) {
			font-size: 32px;
		}
	}
	.work-section {
		padding-bottom: 14px;
		background: var(--work-background);
		border-block: 1px solid var(--line);
	}
	.project-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 25px;
		margin-top: 25px;
	}
	.view-more {
		display: flex;
		justify-content: center;
		margin-top: 28px;
	}
	@media (min-width: 741px) {
		.project-grid :global(article:last-child:nth-child(odd)) {
			grid-column: 1/-1;
			display: grid;
			grid-template-columns: 1fr 1fr;
			align-items: stretch;
		}
		.project-grid :global(article:last-child:nth-child(odd) .project-visual) {
			height: 100%;
			aspect-ratio: auto;
			border-bottom: 0;
		}
		.project-grid :global(article:last-child:nth-child(odd) img) {
			height: auto;
		}
	}
	@media (max-width: 740px) {
		.project-grid {
			grid-template-columns: 1fr;
			gap: 22px;
		}
	}
</style>
