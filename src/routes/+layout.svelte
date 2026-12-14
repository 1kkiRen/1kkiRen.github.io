<script lang="ts">
	import Footer from './Footer.svelte';
	import './styles.css';
</script>

<svelte:head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width" />
	<meta
		name="keywords"
		content="Dmitrii Kuzmin, 1kkiRen, NLP, machine learning, tokenization, MIPT, MBZUAI"
	/>
	<meta name="author" content="Dmitrii Kuzmin" />
</svelte:head>

<div class="app">
	<main>
		<slot />
	</main>
	<Footer />
</div>

<style>
	@import '$lib/css/portfolio/footer.css';
</style>
