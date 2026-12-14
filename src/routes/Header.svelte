<script lang="ts">
	import { onMount } from 'svelte';
	import Waves from './Waves.svelte';

	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
	const links = [
		['home', 'Home', 'Главная'],
		['about', 'About', 'Обо мне'],
		['skills', 'Skills', 'Навыки'],
		['experience', 'Experience', 'Опыт'],
		['projects', 'Projects', 'Проекты'],
		['tokenizer', 'Demo', 'Демо'],
		['publications', 'Publications', 'Статьи'],
		['teaching', 'Teaching', 'Занятия'],
		['education', 'Education', 'Образование'],
		['contact', 'Contact', 'Контакты'],
		['social-media', 'Social', 'Соцсети']
	];

	let compact = false;
	let open = false;
	let active = '';
	let header: HTMLElement;
	let toggle: HTMLButtonElement;

	function closeMenu() {
		open = false;
	}

	function escape(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			closeMenu();
			toggle.focus();
		}
	}

	function outside(event: Event) {
		if (header.contains(event.target as Node)) return;
		closeMenu();
		// Keyboard focus can reach the CV link behind the full-screen cover.
		if (!compact && event.type === 'focusin' && event.target instanceof HTMLAnchorElement) {
			document.getElementById('home-section')?.scrollIntoView();
		}
	}

	onMount(() => {
		const sections = links.map(([id]) => document.getElementById(id + '-section'));
		const timeline = document.querySelector<HTMLElement>('.timeline');
		const jobs = Array.from(timeline?.querySelectorAll('article') ?? []);
		const fraction = (n: number) => Math.max(0, Math.min(1, n));
		const update = () => {
			compact = window.scrollY > 1;
			if (!compact) closeMenu();
			const distance = document.documentElement.scrollHeight - innerHeight;
			const atEnd = window.scrollY >= distance - 2;
			const progress = fraction(window.scrollY / Math.max(distance, 1));
			const bounds = timeline?.getBoundingClientRect();
			const cursor = innerHeight * 0.68;
			const nextJobs = jobs.map((job) => job.getBoundingClientRect().top + 44 <= cursor);
			const next = sections.findIndex(
				(section) => section && section.getBoundingClientRect().top > innerHeight * 0.35
			);
			const index = atEnd || next < 0 ? links.length - 1 : Math.max(0, next - 1);
			active = compact ? links[index][0] : '';
			header.style.setProperty('--progress', String(progress));
			if (bounds && timeline) {
				timeline.style.setProperty(
					'--fill',
					String(fraction((cursor - bounds.top - 44) / (bounds.height - 44)))
				);
				jobs.forEach((job, i) => job.classList.toggle('reached', nextJobs[i]));
			}
		};
		update();
		const layout = new ResizeObserver(update);
		layout.observe(document.body);
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			layout.disconnect();
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	});
</script>

<svelte:window on:keydown={escape} on:pointerdown={outside} on:focusin={outside} />

<header
	bind:this={header}
	class="container-header fixed-top"
	id="container-header"
	class:compact
	class:open
>
	<div class="landscape"><Waves paused={compact} /></div>
	<nav aria-label={ru ? 'Портфолио' : 'Portfolio'}>
		<a class="navbar-brand" href={compact ? '#top' : '#home-section'} on:click={closeMenu}>
			<span class="author">{ru ? 'Дмитрий Кузьмин' : 'Dmitrii Kuzmin'}</span>
			{ru ? 'Портфолио' : 'Portfolio'}<span class="period">.</span>
		</a>
		<div class="controls">
			<a
				class="locale"
				href={(ru ? '/' : '/ru') + (active ? '#' + active + '-section' : '')}
				hreflang={ru ? 'en' : 'ru'}
				aria-label={ru ? 'Switch to English' : 'Переключить на русский'}
				on:click={closeMenu}
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.6"
					aria-hidden="true"
					><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.3" ry="10" /><path
						d="M2 12h20"
					/></svg
				>
				{ru ? 'EN' : 'RU'}
			</a>
			<button
				type="button"
				class="menu-toggle"
				bind:this={toggle}
				aria-expanded={open}
				aria-controls="sections"
				on:click={() => (open = !open)}
			>
				{open ? (ru ? 'Закрыть' : 'Close') : ru ? 'Меню' : 'Menu'}
				<span aria-hidden="true" />
			</button>
		</div>
		<ul id="sections">
			{#each links as [id, label, labelRu]}
				<li>
					<a
						class="nav-link"
						href={'#' + id + '-section'}
						aria-current={active === id ? 'location' : undefined}
						on:click={closeMenu}>{ru ? labelRu : label}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
	<a class="scroll-hint" href="#home-section">
		{ru ? 'Листайте вниз' : 'Scroll to explore'}
		<svg
			width="20"
			height="27"
			viewBox="0 0 20 27"
			aria-hidden="true"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5"
		>
			<path d="M10 1v23m-7-7 7 7 7-7" />
		</svg>
	</a>
	<div class="reading-progress" aria-hidden="true" />
</header>

<style lang="css">
	@import '$lib/css/portfolio/header.css';
</style>
