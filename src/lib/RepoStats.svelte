<script lang="ts">
	import { onMount } from 'svelte';
	export let repo: string;
	export let pkg: string | undefined = undefined;
	export let ru: boolean;
	let stats: HTMLDivElement;
	let git: { stars: number; forks: number; date: string } | undefined;
	let version = '';
	let unavailable = false;
	function forks(n: number) {
		if (!ru) return n === 1 ? 'fork' : 'forks';
		const form = new Intl.PluralRules('ru').select(n);
		return form === 'one' ? 'форк' : form === 'few' ? 'форка' : 'форков';
	}
	const fetchJSON = async (url: string, signal: AbortSignal) => {
		const response = await fetch(url, {
			signal,
			credentials: 'omit',
			referrerPolicy: 'no-referrer'
		});
		if (!response.ok) throw new Error(String(response.status));
		return response.json();
	};

	onMount(() => {
		const controller = new AbortController();
		const { signal } = controller;
		let timer: ReturnType<typeof setTimeout>;
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				observer.disconnect();
				timer = setTimeout(() => controller.abort(), 8000);
				fetchJSON('https://api.github.com/repos/1kkiRen/' + repo, signal)
					.then((data) => {
						git = {
							stars: data.stargazers_count,
							forks: data.forks_count,
							date: data.pushed_at.slice(0, 10)
						};
					})
					.catch(() => {
						unavailable = true;
					});
				if (pkg)
					fetchJSON('https://pypi.org/pypi/' + pkg + '/json', signal)
						.then((data) => (version = data.info.version))
						.catch(() => (version = ''));
			},
			{ rootMargin: '350px' }
		);
		observer.observe(stats);
		return () => {
			observer.disconnect();
			controller.abort();
			clearTimeout(timer);
		};
	});
</script>

<div class="stats" bind:this={stats}>
	<a href={'https://github.com/1kkiRen/' + repo} target="_blank" rel="noreferrer">GitHub ↗</a>
	{#if git}
		<span title={ru ? 'Звёзды GitHub' : 'GitHub stars'}>★ {git.stars}</span>
		<span
			><svg
				width="15"
				height="15"
				viewBox="0 0 16 16"
				aria-hidden="true"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				><circle cx="4" cy="3" r="2" /><circle cx="12" cy="3" r="2" /><circle
					cx="8"
					cy="13"
					r="2"
				/><path d="M4 5v3h8V5M8 8v3" /></svg
			>
			{git.forks}
			{forks(git.forks)}</span
		>
		<span>{ru ? 'Обновлено' : 'Updated'} <time datetime={git.date}>{git.date}</time></span>
	{:else if unavailable}
		<span>{ru ? 'Статистика недоступна' : 'Stats unavailable'}</span>
	{/if}
	{#if pkg}<a href={'https://pypi.org/project/' + pkg + '/'} target="_blank" rel="noreferrer"
			>PyPI{version ? ' v' + version : ''} ↗</a
		>{/if}
</div>

<style>
	.stats {
		display: flex;
		align-items: center;
		gap: 0.45rem 1rem;
		flex-wrap: wrap;
		font-size: 0.86rem;
		color: var(--slate);
		min-height: 1.75rem;
	}
	a {
		color: var(--bronze);
		font-weight: 600;
		white-space: nowrap;
	}
	span {
		white-space: nowrap;
	}
</style>
