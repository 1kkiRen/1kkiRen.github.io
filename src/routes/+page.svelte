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

	const title = 'Dmitrii Kuzmin — NLP Engineer & Researcher';
	const description =
		'AI agent platforms at MIPT, multilingual tokenization at MBZUAI and machine learning teaching at Innopolis University. Research papers, open-source software and CV.';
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

<div class="portfolio">
	<Header />
	<div class="cover-spacer" aria-hidden="true" />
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
</div>
