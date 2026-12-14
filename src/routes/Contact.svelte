<script lang="ts">
	import cv from '$lib/files/CV.pdf';
	import Arrow from './Arrow.svelte';
	import Social from './Social.svelte';
</script>

<section id="contact-section" class="block" aria-labelledby="contact">
	<div class="wrap">
		<h2 id="contact">Get in touch</h2>
		<a class="email" href="mailto:1kkiren@mail.ru">1kkiren@mail.ru <Arrow /></a>
		<div class="contacts">
			<Social />
			<div class="links">
				<a href={cv} download="Dmitrii_Kuzmin_CV_EN.pdf">CV in English ↓</a>
				<a
					href="https://github.com/1kkiRen/1kkiRen/raw/refs/heads/main/CV__Ru_.pdf"
					data-sveltekit-reload>CV in Russian ↓</a
				>
			</div>
		</div>
	</div>
</section>

<style lang="css">
	@import '$lib/css/portfolio/contact.css';
</style>
