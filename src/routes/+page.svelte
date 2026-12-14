<script lang="ts">
	import About from './About.svelte';
	import Home from './Home.svelte';
	import Skills from './Skills.svelte';
	import Projects from './Projects.svelte';
	import Contact from './Contact.svelte';
	import Social from './Social.svelte';
	import Header from './Header.svelte';
	import Experience from './Experience.svelte';
	import Publications from './Publications.svelte';
	import Education from './Education.svelte';

	import { onMount } from 'svelte';

	const title = 'Dmitrii Kuzmin — NLP Engineer & Researcher';
	const description =
		'AI agent platforms at MIPT, multilingual tokenization at MBZUAI and machine learning teaching at Innopolis University. Research papers, open-source software and CV.';

	onMount(() => {
		const header = document.getElementById('container-header');
		const navbar = header?.querySelector('nav');
		if (!header || !navbar) return;
		const updateHeader = () => {
			const scrolled = window.scrollY > 0;
			header.style.height = scrolled ? '11.5vh' : '100vh';
			navbar.style.marginLeft = scrolled ? '1vw' : '20vw';
		};

		updateHeader();
		window.addEventListener('scroll', updateHeader);
		return () => window.removeEventListener('scroll', updateHeader);
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://1kkiren.ru/" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="https://1kkiren.ru/" />
</svelte:head>

<section>
	<!-- <div style="height: 45vh; background-color: #1c2333;" /> -->
	<Header />
	<div style="height: 100vh; background-color: #1c2333;" />

	<Home />
	<div class="fade-transition dark-to-light" />
	<About />
	<div class="fade-transition light-to-dark" />
	<Skills />
	<div class="fade-transition dark-to-light" />
	<Experience />
	<Projects />
	<div class="fade-transition light-to-dark" />
	<Publications />
	<div class="fade-transition dark-to-light" />
	<Education />
	<div class="fade-transition light-to-dark" />
	<Contact />
	<div class="fade-transition dark-to-light" />
	<Social />
</section>
