<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
</script>

<section class="contact" id="contact-section">
	<div class="title">
		<h2>{ru ? 'Связаться со мной' : 'Contact Me'}</h2>
		<p>
			{ru
				? 'Открыт к совместным исследованиям и инженерным проектам в области NLP, дообучения языковых моделей и токенизации.'
				: 'Open to research collaborations and engineering roles in NLP, LLM fine-tuning, and tokenizer work.'}
		</p>
	</div>
	<div class="content">
		<article>
			<h3>{ru ? 'Почта' : 'Direct Email'}</h3>
			<a class="btn primary" href="mailto:1kkiren@mail.ru?subject=Portfolio" id="email"
				>1kkiren@mail.ru</a
			>
		</article>
		<article>
			<h3>Telegram</h3>
			<a class="btn secondary" href="https://t.me/ikkiren" target="_blank" rel="noreferrer"
				>@ikkiren</a
			>
		</article>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/contact.css';
</style>
