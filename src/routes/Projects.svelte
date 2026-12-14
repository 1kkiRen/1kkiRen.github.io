<script lang="ts">
	import { onMount } from 'svelte';
	import type Carousel from 'bootstrap/js/dist/carousel';
	import image4 from '$lib/images/image4.png';
	import image6 from '$lib/images/image6.png';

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
			<button
				type="button"
				data-bs-target="#carouselExampleDark"
				data-bs-slide-to="0"
				class="active"
				aria-current="true"
				aria-label="TokenizerChanger"
			/>
			<button
				type="button"
				data-bs-target="#carouselExampleDark"
				data-bs-slide-to="1"
				aria-label={ru ? 'Бот для календаря' : 'Calendar chatbot'}
			/>
		</div>

		<div class="carousel-inner" aria-live="polite">
			<div class="carousel-item active">
				<img src={image4} class="d-block w-100" alt="" />
				<div class="carousel-caption">
					<h3><a href={base + 'tokenizer-changer'}>TokenizerChanger</a></h3>
					<p>
						{ru
							? 'Открытая Python-библиотека для добавления, удаления и объединения токенов в токенизаторах Hugging Face.'
							: 'Open-source Python library for adding, removing and merging tokens in existing Hugging Face tokenizers.'}
					</p>
					<p class="links">
						<a href={base + 'tokenizer-changer'}>{ru ? 'О проекте' : 'View project'} →</a><span
							>·</span
						><a href="#tokenizer-section">{ru ? 'Демо' : 'Demo'}</a>
					</p>
				</div>
			</div>
			<div class="carousel-item">
				<img src={image6} class="d-block w-100" alt="" />
				<div class="carousel-caption">
					<h3><a href={base + 'calendar-chatbot'}>CRUD Calendar LLM Chatbot</a></h3>
					<p>
						{ru
							? 'Telegram-бот для управления событиями календаря и подготовки обзоров новостей по заданной теме.'
							: 'A Telegram bot that manages calendar events and summarizes recent news on a requested topic.'}
					</p>
					<p class="links">
						<a href={base + 'calendar-chatbot'}>{ru ? 'О проекте' : 'View project'} →</a><span
							>·</span
						><a href="mailto:1kkiren@mail.ru?subject=Calendar%20LLM"
							>{ru ? 'Запросить демо' : 'Request demo'}</a
						>
					</p>
				</div>
			</div>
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
				<p>{project.summary[ru ? 1 : 0]}</p>
				{#if project.repo}<RepoStats repo={project.repo} pkg={project.pkg} {ru} />{/if}
			</article>
		{/each}
	</div>
</section>

<style>
	@import '$lib/css/portfolio/projects.css';
</style>
