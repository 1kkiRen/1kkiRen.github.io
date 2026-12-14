<script lang="ts">
	import { page } from '$app/stores';
	import RepoStats from '$lib/RepoStats.svelte';
	import { reveal } from '$lib/reveal';
	import type { PageData } from './$types';
	export let data: PageData;
	$: project = data.project;
	$: ru = $page.params.lang === 'ru';
	$: lang = ru ? 1 : 0;
	$: path = '/projects/' + project.slug;
	$: root = ru ? '/ru' : '/';
</script>

<svelte:head>
	<title>{project.name} — {ru ? 'Дмитрий Кузьмин' : 'Dmitrii Kuzmin'}</title>
	<meta name="description" content={project.summary[lang]} />
	<link rel="canonical" href={'https://1kkiren.ru' + (ru ? '/ru' : '') + path} />
	<link rel="alternate" hreflang="en" href={'https://1kkiren.ru' + path} />
	<link rel="alternate" hreflang="ru" href={'https://1kkiren.ru/ru' + path} />
</svelte:head>
<div class="portfolio case" use:reveal>
	<header>
		<nav>
			<a href={root + '#projects-section'}>← {ru ? 'Все проекты' : 'All projects'}</a>
			<a class="switch" href={(ru ? '' : '/ru') + path} hreflang={ru ? 'en' : 'ru'}
				>{ru ? 'EN' : 'RU'}</a
			>
		</nav>
		<div class="title">
			<p class="stack">{project.stack.join(' · ')}</p>
			<h1>{project.name}</h1>
			<p>{project.summary[lang]}</p>
		</div>
	</header>
	<article>
		<ol>
			{#each project.flow as step, i}
				<li><small>0{i + 1}</small>{step[lang]}</li>
			{/each}
		</ol>
		<h2>{ru ? 'Как это работает' : 'How it works'}</h2>
		<p>{project.implementation[lang]}</p>
		<h2>{ru ? 'Результат' : 'Outcome'}</h2>
		<p>{project.result[lang]}</p>
		{#if project.repo}
			{#key project.repo}<RepoStats repo={project.repo} pkg={project.pkg} {ru} />{/key}
		{/if}
		<div class="more">
			{#if project.docs}<a href={project.docs} target="_blank" rel="noreferrer"
					>{ru ? 'Документация' : 'Documentation'} ↗</a
				>{/if}
			{#if project.slug === 'tokenizer-changer'}<a href={root + '#tokenizer-section'}
					>{ru ? 'Сравнить токенизаторы' : 'Compare tokenizers'} →</a
				>
			{:else if project.slug === 'reasoning-reliability'}<a href={root + '#publications-section'}
					>{ru ? 'Исследования' : 'Research'} →</a
				>
			{:else if !project.repo}<a
					href={'mailto:1kkiren@mail.ru?subject=' + encodeURIComponent(project.name)}
					>{ru ? 'Обсудить проект' : 'Discuss this project'} ↗</a
				>{/if}
		</div>
	</article>
</div>

<style>
	.case {
		min-height: 100svh;
	}
	header {
		background: var(--navy);
		color: var(--cream);
		padding: 2rem max(6vw, (100% - 58rem)/2) 6rem;
	}
	nav,
	.more {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 1.5rem;
	}
	nav a {
		color: var(--gold);
		font-weight: 560;
		text-decoration: none;
		padding-block: 0.65rem;
	}
	nav a:hover {
		color: var(--cream);
	}
	.switch {
		border: 1px solid #ffd29a90;
		border-radius: 2rem;
		padding: 0.5rem 1rem;
	}
	.case .title .stack {
		color: var(--gold);
		letter-spacing: 0.05em;
		font-size: 0.95rem;
		margin-top: 3rem;
	}
	h1 {
		font-weight: 640;
		letter-spacing: -0.048em;
		font-size: clamp(1.75rem, 5.9vw, 4.2rem);
		margin: 0.7rem 0;
	}
	.case .title p {
		color: var(--pale);
		max-width: 42rem;
	}
	article {
		margin: -2.1rem auto 0;
		width: min(88%, 58rem);
		padding-bottom: 5rem;
	}
	ol {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
	}
	li {
		border-radius: 0.8rem;
		background: #fffdfa;
		border: 1px solid #eedbcc;
		box-shadow: 0 0.55rem 1.4rem #3623100c;
		padding: 1.3rem;
		font-weight: 600;
	}
	small {
		display: block;
		margin-bottom: 0.3rem;
		color: var(--bronze);
	}
	.case h2 {
		margin-top: 3rem;
		font-size: clamp(1.45rem, 3vw, 2rem);
	}
	article p {
		margin: 1rem 0 1.7rem;
		color: var(--slate);
		font-size: clamp(1rem, 1.3vw, 1.1rem);
		line-height: 1.8;
		max-width: 48rem;
	}
	.more {
		margin-top: 2rem;
		justify-content: flex-start;
	}
	.more a {
		color: var(--bronze);
		font-weight: 600;
	}
	@media (max-width: 680px) {
		ol {
			grid-template-columns: 1fr;
			gap: 0.6rem;
		}
		li {
			padding: 1rem;
			display: flex;
			gap: 0.85rem;
			align-items: baseline;
		}
		small {
			margin: 0;
		}
	}
</style>
