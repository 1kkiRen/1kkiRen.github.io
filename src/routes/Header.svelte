<script lang="ts">
	import { assets } from '$app/paths';
	import Arrow from './Arrow.svelte';
</script>

<header class="wrap" id="home-section">
	<a href="#home-section" class="brand" aria-label="1kkiRen home">
		<img src="{assets}/favicon.svg" width="30" height="30" alt="" />
		1kkiRen
	</a>
	<nav aria-label="Main">
		<a href="#publications-section">Research</a>
		<a href="#experience-section">Experience</a>
		<a href="#projects-section">Projects</a>
		<a href="#education-section">Education</a>
	</nav>
	<a href="#contact-section" class="contact-link">Contact <Arrow /></a>
</header>

<style lang="css">
	@import '$lib/css/portfolio/header.css';
</style>
