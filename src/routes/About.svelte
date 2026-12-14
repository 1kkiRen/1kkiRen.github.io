<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
	import image2 from '$lib/images/image2.jpg';
</script>

<section class="about" id="about-section">
	<div class="title">
		{#if ru}
			<h2>Обо мне</h2>
			<p>
				В <strong>МФТИ</strong> я разрабатываю платформы для ИИ-агентов. В <strong>MBZUAI</strong>
				работаю стажёром-исследователем и изучаю, как языковые модели обрабатывают разные языки. В
				<strong>Университете Иннополис</strong> веду практические занятия по машинному и глубокому обучению.
			</p>
			<p>
				Исследую, как адаптировать токенизаторы к новым языкам и выявлять ошибки в математических
				рассуждениях моделей. Мои работы по токенизации опубликованы в сборнике IJCNLP-AACL и
				журнале Doklady Mathematics.
			</p>
		{:else}
			<h2>About Me</h2>
			<p>
				I build platforms for AI agents at <strong>MIPT</strong> and study how language models
				process different languages as an NLP Research Intern at <strong>MBZUAI</strong>. I also
				teach practical machine learning and deep learning at <strong>Innopolis University</strong>.
			</p>
			<p>
				My research focuses on adapting tokenizers to new languages and detecting mistakes in
				mathematical reasoning. My work on tokenization has appeared in IJCNLP-AACL and Doklady
				Mathematics.
			</p>
		{/if}
	</div>
	<div class="portrait">
		<img
			width="3456"
			height="2666"
			loading="lazy"
			src={image2}
			alt={ru ? 'Дмитрий Кузьмин' : 'Dmitrii Kuzmin'}
		/>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/about.css';
</style>
