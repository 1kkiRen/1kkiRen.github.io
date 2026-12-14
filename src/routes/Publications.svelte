<script lang="ts">
	import { page } from '$app/stores';
	$: ru = $page.params.lang === 'ru';
	import Citation from './Citation.svelte';
	import glitch from '$lib/papers/retokenization.bib?raw';
	import adaptation from '$lib/papers/adaptation.bib?raw';
</script>

<section class="publications" id="publications-section">
	<div class="title">
		<h2>{ru ? 'Публикации' : 'Publications'}</h2>
		<p>
			{ru
				? 'Адаптация токенизаторов и изменение разбиения текста во время работы языковой модели.'
				: 'Tokenizer adaptation and inference-time retokenization for large language models.'}
		</p>
	</div>
	<div class="papers">
		<article>
			<h3>Mitigating the Impact of Glitch Tokens via Targeted Retokenization</h3>
			<div class="meta">
				{ru
					? 'IJCNLP-AACL 2026 · Один из трёх первых авторов с равным вкладом'
					: 'IJCNLP-AACL 2026 · Co-first author · Equal contribution by the first three authors'}
			</div>
			<p>
				{ru
					? 'Некоторые токены так редко встречаются при обучении, что модель с трудом их интерпретирует. Мы изменили разбиение текста при инференсе, сохранив веса модели. В тесте GSM8K, где ключевые существительные заменили на недообученные токены, точность Qwen2.5-7B-Instruct выросла с 79,0% до 90,2%.'
					: 'Some tokens appear so rarely during training that a model struggles to interpret them. We changed how the tokenizer splits text at inference time without modifying model weights. On a modified GSM8K test where undertrained tokens replaced key nouns, Qwen2.5-7B-Instruct’s accuracy rose from 79.0% to 90.2%.'}
			</p>
			<p class="links">
				<a href="https://aclanthology.org/2026.aacl-short.13/" target="_blank" rel="noreferrer"
					>ACL Anthology</a
				>
				·
				<a href="https://aclanthology.org/2026.aacl-short.13.pdf" target="_blank" rel="noreferrer"
					>PDF</a
				>
				<Citation bib={glitch} {ru} />
			</p>
		</article>
		<article>
			<h3>
				A Multi-Aspect Evaluation of Tokenizer Adaptation Methods for Large Language Models on
				Russian
			</h3>
			<div class="meta">
				{ru
					? 'Doklady Mathematics, 112(2), 455–464 (2025) · Соавтор · Постер принят на AI Journey 2025'
					: 'Doklady Mathematics, 112(2), 455–464 (2025) · Co-author · Poster accepted at AI Journey 2025'}
			</div>
			<p>
				{ru
					? 'Мы сравнили три подхода к адаптации токенизаторов к русскому языку на MERA, MMLU и TA-Bench. На SberQuAD метод ZeTT сократил среднее число токенов на слово в ответах с 3,70 до 2,34.'
					: 'We compared three ways of adapting tokenizers to Russian on MERA, MMLU and TA-Bench. On SberQuAD, the ZeTT method reduced the average number of output tokens per word from 3.70 to 2.34.'}
			</p>
			<p class="links">
				<a href="https://www.mathnet.ru/eng/danma690" target="_blank" rel="noreferrer"
					>Math-Net.Ru</a
				>
				·
				<a href="https://doi.org/10.1134/S1064562425700395" target="_blank" rel="noreferrer">DOI</a>
				<Citation bib={adaptation} {ru} />
			</p>
		</article>
	</div>
	<div class="title">
		<h2>{ru ? 'Текущие исследования' : 'Ongoing research'}</h2>
	</div>
	<div class="papers">
		<article>
			<h3>
				{ru
					? 'TokenSubstitution — адаптация к новому языку при фиксированном размере словаря'
					: 'TokenSubstitution — Fixed-vocabulary language adaptation'}
			</h3>
			<div class="meta">
				{ru ? 'Первый автор · Рукопись в работе' : 'First author · Manuscript in progress'}
			</div>
			<p>
				{ru
					? 'Для адаптации к новому языку я заменяю редкие токены, от которых не зависят другие правила слияния BPE. Заменил 10% словаря в каждой из моделей Llama-3.2-1B-Instruct и Qwen3.5-2B. На запросах из обучающих корпусов число токенов сократилось на 14–15% для русского и на 24–32% для японского языка.'
					: 'I adapt a model to a new language by replacing rare tokens that no other byte-pair encoding (BPE) merge depends on. I replaced 10% of each vocabulary in Llama-3.2-1B-Instruct and Qwen3.5-2B. Prompts sampled from the training corpora then used 14–15% fewer tokens in Russian and 24–32% fewer in Japanese.'}
			</p>
		</article>
		<article>
			<h3>
				{ru
					? 'Reasoning Reliability — неопределённость в математических рассуждениях'
					: 'Reasoning Reliability — Uncertainty in mathematical reasoning'}
			</h3>
			<div class="meta">{ru ? 'Руководитель исследования · МФТИ' : 'Research lead · MIPT'}</div>
			<p>
				{ru
					? 'На 11 714 ответах Gemma 4 я сравнил четыре способа оценки неопределённости с базовым методом, который учитывал только длину ответа. На пяти из шести русскоязычных математических наборов данных методы на основе вероятностей токенов показали лучший AUROC при выявлении ошибок.'
					: 'I compared four uncertainty estimators against an answer-length baseline using 11,714 answers extracted from Gemma 4 outputs. On five of six Russian math datasets, methods based on token probabilities achieved the highest AUROC for error detection.'}
			</p>
			<p class="links">
				<a href="https://github.com/1kkiRen/reasoning-reliability" target="_blank" rel="noreferrer"
					>{ru ? 'Код на GitHub' : 'Code on GitHub'}</a
				>
			</p>
		</article>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/publications.css';
</style>
