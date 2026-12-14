<script lang="ts">
	import { onMount } from 'svelte';
	import Waves from './Waves.svelte';

	const links = [
		['home', 'Home'],
		['about', 'About'],
		['skills', 'Skills'],
		['experience', 'Experience'],
		['projects', 'Projects'],
		['publications', 'Publications'],
		['education', 'Education'],
		['contact', 'Contact'],
		['social-media', 'Social']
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
		const update = () => {
			compact = window.scrollY > 1;
			if (!compact) closeMenu();
			const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
			const next = sections.findIndex(
				(section) => section && section.getBoundingClientRect().top > innerHeight * 0.35
			);
			const index = atEnd || next < 0 ? links.length - 1 : Math.max(0, next - 1);
			active = compact ? links[index][0] : '';
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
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
	<nav aria-label="Portfolio">
		<a class="navbar-brand" href={compact ? '#top' : '#home-section'} on:click={closeMenu}>
			<span class="author">Dmitrii Kuzmin</span>
			Portfolio<span class="period">.</span>
		</a>
		<button
			class="menu-toggle"
			bind:this={toggle}
			aria-expanded={open}
			aria-controls="sections"
			on:click={() => (open = !open)}
		>
			{open ? 'Close' : 'Menu'}
			<span aria-hidden="true" />
		</button>
		<ul id="sections">
			{#each links as [id, label]}
				<li>
					<a
						class="nav-link"
						href={'#' + id + '-section'}
						aria-current={active === id ? 'location' : undefined}
						on:click={closeMenu}>{label}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
	<a class="scroll-hint" href="#home-section">
		Scroll to explore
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
</header>

<style lang="css">
	@import '$lib/css/portfolio/header.css';
</style>
