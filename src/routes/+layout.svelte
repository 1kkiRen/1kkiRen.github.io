<script lang="ts">
	import 'bootstrap/dist/css/bootstrap.min.css';
	import '@fontsource-variable/montserrat';
	import Footer from './Footer.svelte';
	import './styles.css';
	import { afterNavigate } from '$app/navigation';
	afterNavigate(({ to }) => {
		document.documentElement.lang = to?.params?.lang === 'ru' ? 'ru' : 'en';
	});
</script>

<svelte:head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="theme-color" content="#1c2333" />
	<meta
		name="keywords"
		content="Dmitrii Kuzmin, 1kkiRen, NLP, machine learning, tokenization, MIPT, MBZUAI"
	/>
	<meta name="author" content="Dmitrii Kuzmin" />
</svelte:head>

<div class="app">
	<main id="top">
		<slot />
	</main>
	<Footer />
</div>
