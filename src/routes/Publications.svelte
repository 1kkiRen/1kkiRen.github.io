<section class="publications" id="publications-section">
	<div class="title">
		<h2>Publications</h2>
		<p>Tokenizer adaptation and inference-time retokenization for large language models.</p>
	</div>
	<div class="papers">
		<article>
			<h3>Mitigating the Impact of Glitch Tokens via Targeted Retokenization</h3>
			<div class="meta">
				IJCNLP-AACL 2026 · Co-first author · Equal contribution by the first three authors
			</div>
			<p>
				Some tokens appear so rarely during training that a model struggles to interpret them. We
				changed how the tokenizer splits text at inference time without modifying model weights. On
				a modified GSM8K test where undertrained tokens replaced key nouns, Qwen2.5-7B-Instruct’s
				accuracy rose from 79.0% to 90.2%.
			</p>
			<p class="links">
				<a href="https://aclanthology.org/2026.aacl-short.13/" target="_blank" rel="noreferrer"
					>ACL Anthology</a
				>
				·
				<a href="https://aclanthology.org/2026.aacl-short.13.pdf" target="_blank" rel="noreferrer"
					>PDF</a
				>
			</p>
		</article>
		<article>
			<h3>
				A Multi-Aspect Evaluation of Tokenizer Adaptation Methods for Large Language Models on
				Russian
			</h3>
			<div class="meta">
				Doklady Mathematics, 112(2), 455–464 (2025) · Co-author · Poster accepted at AI Journey 2025
			</div>
			<p>
				We compared three ways of adapting tokenizers to Russian on MERA, MMLU and TA-Bench. On
				SberQuAD, the ZeTT method reduced the average number of output tokens per word from 3.70 to
				2.34.
			</p>
			<p class="links">
				<a href="https://www.mathnet.ru/eng/danma690" target="_blank" rel="noreferrer"
					>Math-Net.Ru</a
				>
				·
				<a href="https://doi.org/10.1134/S1064562425700395" target="_blank" rel="noreferrer">DOI</a>
			</p>
		</article>
	</div>
	<div class="title">
		<h2>Ongoing research</h2>
	</div>
	<div class="papers">
		<article>
			<h3>TokenSubstitution — Fixed-vocabulary language adaptation</h3>
			<div class="meta">First author · Manuscript in progress</div>
			<p>
				I adapt a model to a new language by replacing rare tokens that no other byte-pair encoding
				(BPE) merge depends on. I replaced 10% of each vocabulary in Llama-3.2-1B-Instruct and
				Qwen3.5-2B. Prompts sampled from the training corpora then used 14–15% fewer tokens in
				Russian and 24–32% fewer in Japanese.
			</p>
		</article>
		<article>
			<h3>Reasoning Reliability — Uncertainty in mathematical reasoning</h3>
			<div class="meta">Research lead · MIPT</div>
			<p>
				I compared four uncertainty estimators against an answer-length baseline using 11,714
				answers extracted from Gemma 4 outputs. On five of six Russian math datasets, methods based
				on token probabilities achieved the highest AUROC for error detection.
			</p>
			<p class="links">
				<a href="https://github.com/1kkiRen/reasoning-reliability" target="_blank" rel="noreferrer"
					>Code on GitHub</a
				>
			</p>
		</article>
	</div>
</section>

<style>
	@import '$lib/css/portfolio/publications.css';
</style>
