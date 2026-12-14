<script lang="ts">
	import Header from './Header.svelte';
	import Home from './Home.svelte';
	import Publications from './Publications.svelte';
	import Experience from './Experience.svelte';
	import Projects from './Projects.svelte';
	import Skills from './Skills.svelte';
	import Education from './Education.svelte';
	import Contact from './Contact.svelte';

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

<Header />
<Home />
<Publications />
<Experience />
<Projects />
<Skills />
<Education />
<Contact />
