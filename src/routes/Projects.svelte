<script lang="ts">
	import { onMount } from 'svelte';
	import type Carousel from 'bootstrap/js/dist/carousel';
	import tokenizerPreview from '$lib/images/image4.png';
	import CodePreview from './CodePreview.svelte';

	import { page } from '$app/stores';
	import { projects } from '$lib/projects';
	import RepoStats from '$lib/RepoStats.svelte';
	$: ru = $page.params.lang === 'ru';
	$: base = (ru ? '/ru' : '') + '/projects/';
	let slides: HTMLDivElement;
	onMount(() => {
		let carousel: Carousel | undefined;
		import('bootstrap/js/dist/carousel').then(({ default: Slider }) => {
			if (slides?.isConnected) carousel = Slider.getOrCreateInstance(slides);
		});
		return () => carousel?.dispose();
	});
</script>

<section class="projects" id="projects-section">
	<div class="title">
		<h2>{ru ? 'Мои проекты' : 'My Projects'}</h2>
	</div>
	<div
		bind:this={slides}
		id="carouselExampleDark"
		class="carousel slide"
		aria-label={ru ? 'Галерея проектов' : 'Project gallery'}
		role="region"
	>
		<div class="carousel-indicators">
			{#each projects as project, i}
				<button
					type="button"
					data-bs-target="#carouselExampleDark"
					data-bs-slide-to={i}
					class:active={i === 0}
					aria-current={i === 0 ? 'true' : undefined}
					aria-label={project.name}
				/>
			{/each}
		</div>
		<div class="carousel-inner" aria-live="polite">
			{#each projects as project, i}
				<div class="carousel-item" class:active={i === 0}>
					{#if project.slug === 'tokenizer-changer'}
						<img src={tokenizerPreview} class="d-block w-100" alt="" />
					{:else}
						<CodePreview repo={project.repo} />
					{/if}
					<div class="carousel-caption">
						<h3><a href={base + project.slug}>{project.name}</a></h3>
						<p>{project.summary[ru ? 1 : 0]}</p>
						<p class="links">
							<a href={base + project.slug}>{ru ? 'О проекте' : 'View project'} →</a>
							<span>·</span>
							<a
								href={'https://github.com/1kkiRen/' + project.repo}
								target="_blank"
								rel="noreferrer">GitHub ↗</a
							>
						</p>
					</div>
				</div>
			{/each}
		</div>
		<button
			class="carousel-control-prev"
			type="button"
			data-bs-target="#carouselExampleDark"
			data-bs-slide="prev"
		>
			<span class="carousel-control-prev-icon" aria-hidden="true" />
			<span class="visually-hidden">{ru ? 'Предыдущий' : 'Previous'}</span>
		</button>
		<button
			class="carousel-control-next"
			type="button"
			data-bs-target="#carouselExampleDark"
			data-bs-slide="next"
		>
			<span class="carousel-control-next-icon" aria-hidden="true" />
			<span class="visually-hidden">{ru ? 'Следующий' : 'Next'}</span>
		</button>
	</div>

	<div class="catalog">
		{#each projects as project}
			<article class="project-row">
				<h3><a href={base + project.slug}>{project.name}<span aria-hidden="true">↗</span></a></h3>
				<p>{project.stack.join(' · ')}</p>
				<RepoStats repo={project.repo} pkg={project.pkg} {ru} />
			</article>
		{/each}
	</div>
</section>

<style>
	@import '$lib/css/portfolio/projects.css';
</style>
