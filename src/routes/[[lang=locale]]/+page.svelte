<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
	import About from '../About.svelte';
	import Home from '../Home.svelte';
	import Skills from '../Skills.svelte';
	import Projects from '../Projects.svelte';
	import Contact from '../Contact.svelte';
	import Social from '../Social.svelte';
	import Header from '../Header.svelte';
	import Experience from '../Experience.svelte';
	import Publications from '../Publications.svelte';
	import Education from '../Education.svelte';

	import Teaching from '../Teaching.svelte';
	import Tokenizer from '../Tokenizer.svelte';
	import { reveal } from '$lib/reveal';
	$: canonical = ru ? 'https://1kkiren.ru/ru' : 'https://1kkiren.ru/';
	$: title = ru
		? 'Дмитрий Кузьмин — NLP-инженер и исследователь'
		: 'Dmitrii Kuzmin — NLP Engineer & Researcher';
	$: description = ru
		? 'Разрабатываю платформы для ИИ-агентов в МФТИ, исследую токенизацию в MBZUAI и преподаю машинное обучение в Университете Иннополис. Статьи, проекты и резюме.'
		: 'AI agent platforms at MIPT, multilingual tokenization at MBZUAI and machine learning teaching at Innopolis University. Research papers, open-source software and CV.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" hreflang="en" href="https://1kkiren.ru/" />
	<link rel="alternate" hreflang="ru" href="https://1kkiren.ru/ru" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
</svelte:head>

<div class="portfolio" use:reveal>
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
	<Tokenizer />
	<div class="fade-transition light-to-dark" />
	<Publications />
	<div class="fade-transition dark-to-light" />
	<Teaching />
	<Education />
	<div class="fade-transition light-to-dark" />
	<Contact />
	<div class="fade-transition dark-to-light" />
	<Social />
</div>
