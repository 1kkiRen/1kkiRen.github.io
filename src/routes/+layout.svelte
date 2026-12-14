<script lang="ts">
	import '@fontsource-variable/inter';
	import '@fontsource/fira-mono/latin-400.css';
	import Footer from './Footer.svelte';
	import './styles.css';
</script>

<svelte:head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="author" content="Dmitrii Kuzmin" />
</svelte:head>

<main>
	<slot />
</main>
<Footer />
